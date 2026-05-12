import type { IJobRepository } from '../interfaces/job.repository.interface';
import { Job } from '../entities/job.entity';
export declare class JobService {
    private readonly jobRepository;
    constructor(jobRepository: IJobRepository);
    getAllJobs(): Promise<Job[]>;
    getJobById(id: string): Promise<Job | null>;
    getJobByTitle(title: string): Promise<Job | null>;
    createJob(title: string, description: string): Promise<Job>;
    updateJob(id: string, title: string, description: string): Promise<Job>;
    deleteJob(id: string): Promise<void>;
    saveOrUpdateJob(job: Partial<Job>): Promise<Job>;
}
