import { InterviewService } from '../services/interview.service';
import { Interview } from '../entities/interview.entity';
export declare class InterviewController {
    private readonly interviewService;
    constructor(interviewService: InterviewService);
    getAllInterviews(): Promise<Interview[]>;
    getInterviewById(id: string): Promise<Interview | null>;
    createInterview(body: {
        jobId: string;
        candidateId: string;
        interviewDate: Date;
        result: string;
    }): Promise<Interview>;
    updateInterview(id: string, body: {
        interviewDate: Date;
        result: string;
    }): Promise<Interview>;
    deleteInterview(id: string): Promise<void>;
}
