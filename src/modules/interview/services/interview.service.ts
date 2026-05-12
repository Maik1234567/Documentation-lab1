import { Injectable, Inject } from '@nestjs/common';
import type { IInterviewRepository } from '../interfaces/interview.repository.interface';
import { INTERVIEW_REPOSITORY_TOKEN } from '../interfaces/interview.repository.interface';
import { Interview } from '../entities/interview.entity';

@Injectable()
export class InterviewService {
  constructor(@Inject(INTERVIEW_REPOSITORY_TOKEN) private readonly interviewRepository: IInterviewRepository) {}

  async getAllInterviews(): Promise<Interview[]> {
    return this.interviewRepository.find();
  }

  async getInterviewById(id: string): Promise<Interview | null> {
    return this.interviewRepository.findById(id);
  }

  async getInterviewByJobAndCandidate(jobId: string, candidateId: string): Promise<Interview | null> {
    return this.interviewRepository.findByJobAndCandidate(jobId, candidateId);
  }

  async createInterview(jobId: string, candidateId: string, interviewDate: Date, result: string): Promise<Interview> {
    return this.interviewRepository.create({ jobId, candidateId, interviewDate, result });
  }

  async updateInterview(id: string, interviewDate: Date, result: string): Promise<Interview> {
    return this.interviewRepository.update(id, { interviewDate, result });
  }

  async deleteInterview(id: string): Promise<void> {
    return this.interviewRepository.delete(id);
  }

  async saveOrUpdateInterview(interview: Partial<Interview>): Promise<Interview> {
    return this.interviewRepository.saveOrUpdate(interview);
  }

  async findAll(): Promise<Interview[]> {
    return this.interviewRepository.findAll();
  }

  async findByResult(result: string): Promise<Interview[]> {
    return this.interviewRepository.findByResult(result);
  }
}
