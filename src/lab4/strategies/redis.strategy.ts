import Redis from 'ioredis';
import { IOutputStrategy } from '../interfaces/output-strategy.interface';

export class RedisStrategy implements IOutputStrategy {
  private readonly client: Redis;

  constructor(host: string, port: number) {
    this.client = new Redis({
      host,
      port,
      lazyConnect: true,
      maxRetriesPerRequest: 1,
      connectTimeout: 5000,
      retryStrategy: () => null, // Don't retry
    });
  }

  async output(data: Record<string, unknown>[]): Promise<void> {
    try {
      await this.client.connect();
      console.log('[RedisStrategy] Connected');

      const pipeline = this.client.pipeline();
      for (const row of data) {
        const key = `budget:${row.bfy}:${row.ftyp}:${row.department}:${row.rsrc}`;
        pipeline.hset(key, this.flattenObject(row));
      }

      await pipeline.exec();
      console.log(`[RedisStrategy] ✅ Stored ${data.length} budget records as hashes`);
    } catch (err) {
      console.error(
        '[RedisStrategy] ❌ Failed to store data:',
        (err as Error).message,
      );
    } finally {
      await this.client.quit().catch(() => undefined);
    }
  }

  private flattenObject(obj: Record<string, unknown>): Record<string, string> {
    const result: Record<string, string> = {};
    for (const [key, value] of Object.entries(obj)) {
      result[key] = String(value ?? '');
    }
    return result;
  }
}
