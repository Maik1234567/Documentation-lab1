import type { IInterviewRepository } from '../interfaces/interview.repository.interface';
import { Interview } from '../entities/interview.entity';
export declare class InterviewService {
    private readonly interviewRepository;
    constructor(interviewRepository: IInterviewRepository);
    getAllInterviews(): Promise<Interview[]>;
    getInterviewById(id: string): Promise<Interview | null>;
    getInterviewByJobAndCandidate(jobId: string, candidateId: string): Promise<Interview | null>;
    createInterview(jobId: string, candidateId: string, interviewDate: Date, result: string): Promise<Interview>;
    updateInterview(id: string, interviewDate: Date, result: string): Promise<Interview>;
    deleteInterview(id: string): Promise<void>;
    saveOrUpdateInterview(interview: Partial<Interview>): Promise<Interview>;
    findAll(): Promise<Interview[]>;
    findByResult(result: string): Promise<Interview[]>;
}
