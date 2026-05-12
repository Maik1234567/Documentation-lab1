import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Candidate } from './entities/candidate.entity';
import { CandidateRepository } from './repositories/candidate.repository';
import { CandidateService } from './services/candidate.service';
import { CandidateController } from './controllers/candidate.controller';
import { CANDIDATE_REPOSITORY_TOKEN } from './interfaces/candidate.repository.interface';

@Module({
  imports: [TypeOrmModule.forFeature([Candidate])],
  providers: [
    {
      provide: CANDIDATE_REPOSITORY_TOKEN,
      useClass: CandidateRepository,
    },
    CandidateService,
  ],
  controllers: [CandidateController],
  exports: [CandidateService, CANDIDATE_REPOSITORY_TOKEN],
})
export class CandidateModule {}
