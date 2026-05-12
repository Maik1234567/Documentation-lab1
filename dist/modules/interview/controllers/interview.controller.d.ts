import type { Response } from 'express';
import { InterviewService } from '../services/interview.service';
import { JobService } from '../../job/services/job.service';
import { CandidateService } from '../../candidate/services/candidate.service';
export declare class InterviewController {
    private readonly interviewService;
    private readonly jobService;
    private readonly candidateService;
    constructor(interviewService: InterviewService, jobService: JobService, candidateService: CandidateService);
    root(): void;
    index(result?: string): unknown;
    newForm(): unknown;
    show(id: string): unknown;
    editForm(id: string): unknown;
    create(body: {
        jobId: string;
        candidateId: string;
        interviewDate: string;
        result: string;
    }, res: Response): any;
    update(id: string, body: {
        interviewDate: string;
        result: string;
    }, res: Response): any;
    remove(id: string, res: Response): any;
}
