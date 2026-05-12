import { Interview } from '../entities/interview.entity';

export interface IInterviewRepository {
  find(): Promise<Interview[]>;
  findById(id: string): Promise<Interview | null>;
  findByJobAndCandidate(jobId: string, candidateId: string): Promise<Interview | null>;
  create(interview: Partial<Interview>): Promise<Interview>;
  update(id: string, interview: Partial<Interview>): Promise<Interview>;
  delete(id: string): Promise<void>;
  saveOrUpdate(interview: Partial<Interview>): Promise<Interview>;
  findAll(): Promise<Interview[]>;
  findByResult(result: string): Promise<Interview[]>;
}

export const INTERVIEW_REPOSITORY_TOKEN = Symbol('IInterviewRepository');
