import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeederService } from './services/seeder.service';
import { CsvReaderService } from './services/csv-reader.service';
import { JobModule } from '../job/job.module';
import { CandidateModule } from '../candidate/candidate.module';
import { InterviewModule } from '../interview/interview.module';
import { getDatabaseConfig } from '../../config/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot(getDatabaseConfig()),
    JobModule,
    CandidateModule,
    InterviewModule,
  ],
  providers: [SeederService, CsvReaderService],
  exports: [SeederService],
})
export class SeederModule {}
