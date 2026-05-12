import { JobService } from '../services/job.service';
import { Job } from '../entities/job.entity';
export declare class JobController {
    private readonly jobService;
    constructor(jobService: JobService);
    getAllJobs(): Promise<Job[]>;
    getJobById(id: string): Promise<Job | null>;
    createJob(body: {
        title: string;
        description: string;
    }): Promise<Job>;
    updateJob(id: string, body: {
        title: string;
        description: string;
    }): Promise<Job>;
    deleteJob(id: string): Promise<void>;
}
