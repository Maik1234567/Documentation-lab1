import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Interview } from './entities/interview.entity';
import { InterviewRepository } from './repositories/interview.repository';
import { InterviewService } from './services/interview.service';
import { InterviewController } from './controllers/interview.controller';
import { INTERVIEW_REPOSITORY_TOKEN } from './interfaces/interview.repository.interface';
import { JobModule } from '../job/job.module';
import { CandidateModule } from '../candidate/candidate.module';

@Module({
  imports: [TypeOrmModule.forFeature([Interview]), JobModule, CandidateModule],
  providers: [
    {
      provide: INTERVIEW_REPOSITORY_TOKEN,
      useClass: InterviewRepository,
    },
    InterviewService,
  ],
  controllers: [InterviewController],
  exports: [InterviewService, INTERVIEW_REPOSITORY_TOKEN],
})
export class InterviewModule {}
