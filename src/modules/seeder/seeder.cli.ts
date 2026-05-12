import { NestFactory } from '@nestjs/core';
import { SeederModule } from './seeder.module';
import { SeederService } from './services/seeder.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(SeederModule);

  try {
    const seederService = app.get(SeederService);
    console.log('Starting data seeding...');
    await seederService.generateAndSeedData(1000);

    const stats = await seederService.getStats();
    console.log('\n=== Seeding Complete ===');
    console.log(`Jobs created: ${stats.jobs}`);
    console.log(`Candidates created: ${stats.candidates}`);
    console.log(`Interviews created: ${stats.interviews}`);
  } catch (error) {
    console.error('Error during seeding:', error);
    process.exit(1);
  }

  await app.close();
  process.exit(0);
}

bootstrap();
