import { Repository } from 'typeorm';
import { Job } from '../entities/job.entity';
import { IJobRepository } from '../interfaces/job.repository.interface';
export declare class JobRepository implements IJobRepository {
    private repository;
    constructor(repository: Repository<Job>);
    find(): Promise<Job[]>;
    findById(id: string): Promise<Job | null>;
    findByTitle(title: string): Promise<Job | null>;
    create(job: Partial<Job>): Promise<Job>;
    update(id: string, job: Partial<Job>): Promise<Job>;
    delete(id: string): Promise<void>;
    saveOrUpdate(job: Partial<Job>): Promise<Job>;
}
