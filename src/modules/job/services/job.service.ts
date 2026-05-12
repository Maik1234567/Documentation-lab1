import { Injectable, Inject } from '@nestjs/common';
import type { IJobRepository } from '../interfaces/job.repository.interface';
import { JOB_REPOSITORY_TOKEN } from '../interfaces/job.repository.interface';
import { Job } from '../entities/job.entity';

@Injectable()
export class JobService {
  constructor(@Inject(JOB_REPOSITORY_TOKEN) private readonly jobRepository: IJobRepository) {}

  async getAllJobs(): Promise<Job[]> {
    return this.jobRepository.find();
  }

  async getJobById(id: string): Promise<Job | null> {
    return this.jobRepository.findById(id);
  }

  async getJobByTitle(title: string): Promise<Job | null> {
    return this.jobRepository.findByTitle(title);
  }

  async createJob(title: string, description: string): Promise<Job> {
    return this.jobRepository.create({ title, description });
  }

  async updateJob(id: string, title: string, description: string): Promise<Job> {
    return this.jobRepository.update(id, { title, description });
  }

  async deleteJob(id: string): Promise<void> {
    return this.jobRepository.delete(id);
  }

  async saveOrUpdateJob(job: Partial<Job>): Promise<Job> {
    return this.jobRepository.saveOrUpdate(job);
  }
}
