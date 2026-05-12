import { Repository } from 'typeorm';
import { Interview } from '../entities/interview.entity';
import { IInterviewRepository } from '../interfaces/interview.repository.interface';
export declare class InterviewRepository implements IInterviewRepository {
    private repository;
    constructor(repository: Repository<Interview>);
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
