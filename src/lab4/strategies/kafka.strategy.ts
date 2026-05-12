import { Kafka, Producer, Partitioners } from 'kafkajs';
import { IOutputStrategy } from '../interfaces/output-strategy.interface';

export class KafkaStrategy implements IOutputStrategy {
  private readonly producer: Producer;
  private readonly topic = 'budget-data';
  private readonly batchSize = 100;
  private connected = false;

  constructor(broker: string) {
    const kafka = new Kafka({
      clientId: 'lab4-producer',
      brokers: [broker],
    });
    this.producer = kafka.producer({
      createPartitioner: Partitioners.DefaultPartitioner,
    });
  }

  private async ensureConnected(): Promise<void> {
    if (this.connected) return;
    try {
      await this.producer.connect();
      this.connected = true;
      console.log('[KafkaStrategy] Connected to broker');
    } catch (err) {
      console.warn('[KafkaStrategy] Could not connect:', (err as Error).message);
      console.warn('[KafkaStrategy] Skipping Kafka output');
    }
  }

  async output(data: Record<string, unknown>[]): Promise<void> {
    try {
      await this.ensureConnected();
      if (!this.connected) {
        console.log('[KafkaStrategy] Skipping - not connected');
        return;
      }

      let sent = 0;
      for (let i = 0; i < data.length; i += this.batchSize) {
        const chunk = data.slice(i, i + this.batchSize);
        const messages = chunk.map((row) => ({
          value: JSON.stringify(row),
          key: `${row.bfy}-${row.ftyp}-${row.department}`,
        }));
        await this.producer.send({ topic: this.topic, messages });
        sent += messages.length;
      }
      console.log(
        `[KafkaStrategy] ✅ Sent ${sent} budget records to topic "${this.topic}"`,
      );
    } catch (err) {
      console.error(
        '[KafkaStrategy] ❌ Failed to send messages:',
        (err as Error).message,
      );
    } finally {
      if (this.connected) {
        await this.producer.disconnect().catch(() => undefined);
        this.connected = false;
      }
    }
  }
}
