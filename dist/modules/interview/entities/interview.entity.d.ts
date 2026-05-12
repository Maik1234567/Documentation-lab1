import { Job } from '../../job/entities/job.entity';
import { Candidate } from '../../candidate/entities/candidate.entity';
export declare class Interview {
    id: string;
    jobId: string;
    candidateId: string;
    interviewDate: Date;
    result: string;
    job: Job;
    candidate: Candidate;
}
