import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Job } from './entities/job.entity';
import { JobRepository } from './repositories/job.repository';
import { JobService } from './services/job.service';
import { JobController } from './controllers/job.controller';
import { JOB_REPOSITORY_TOKEN } from './interfaces/job.repository.interface';

@Module({
  imports: [TypeOrmModule.forFeature([Job])],
  providers: [
    {
      provide: JOB_REPOSITORY_TOKEN,
      useClass: JobRepository,
    },
    JobService,
  ],
  controllers: [JobController],
  exports: [JobService, JOB_REPOSITORY_TOKEN],
})
export class JobModule {}
