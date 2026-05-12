import * as path from 'path';
import { CsvReader } from './csv-reader';
import { DataProcessor } from './data-processor';
import { IOutputStrategy } from './interfaces/output-strategy.interface';
import { ConsoleStrategy } from './strategies/console.strategy';
import { KafkaStrategy } from './strategies/kafka.strategy';
import { RedisStrategy } from './strategies/redis.strategy';

function createStrategy(name: string): IOutputStrategy {
  switch (name.toLowerCase()) {
    case 'kafka': {
      const broker = process.env.KAFKA_BROKER ?? 'localhost:9092';
      console.log(`\n[Lab4] 🚀 Using Kafka Strategy (broker=${broker})\n`);
      return new KafkaStrategy(broker);
    }
    case 'redis': {
      const host = process.env.REDIS_HOST ?? 'localhost';
      const port = parseInt(process.env.REDIS_PORT ?? '6379', 10);
      console.log(
        `\n[Lab4] 🚀 Using Redis Strategy (${host}:${port})\n`,
      );
      return new RedisStrategy(host, port);
    }
    case 'console':
    default:
      console.log('\n[Lab4] 🚀 Using Console Strategy\n');
      return new ConsoleStrategy();
  }
}

export async function runLab4(): Promise<void> {
  const strategyName = (
    process.env.OUTPUT_STRATEGY ?? 'console'
  ).toLowerCase();
  const strategy = createStrategy(strategyName);

  const filePath = path.join(process.cwd(), 'data', 'rtn4-pmj9_version_1040.csv');
  const reader = new CsvReader();

  try {
    console.log(`[Lab4] 📂 Reading data from ${filePath}`);
    const data = await reader.readBudgetData(filePath);
    console.log(`[Lab4] ✅ Loaded ${data.length} budget records\n`);

    if (data.length === 0) {
      console.warn('[Lab4] ⚠️  No data found in CSV file');
      return;
    }

    const processor = new DataProcessor(strategy);
    await processor.process(data);
    console.log('[Lab4] ✅ Done\n');
  } catch (err) {
    console.error('[Lab4] ❌ Failed:', (err as Error).message);
  }
}
