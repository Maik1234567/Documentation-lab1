import { Job } from '../entities/job.entity';
export interface IJobRepository {
    find(): Promise<Job[]>;
    findById(id: string): Promise<Job | null>;
    findByTitle(title: string): Promise<Job | null>;
    create(job: Partial<Job>): Promise<Job>;
    update(id: string, job: Partial<Job>): Promise<Job>;
    delete(id: string): Promise<void>;
    saveOrUpdate(job: Partial<Job>): Promise<Job>;
}
export declare const JOB_REPOSITORY_TOKEN: unique symbol;
