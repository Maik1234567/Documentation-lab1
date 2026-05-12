import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Job } from '../entities/job.entity';
import { IJobRepository } from '../interfaces/job.repository.interface';

@Injectable()
export class JobRepository implements IJobRepository {
  constructor(@InjectRepository(Job) private repository: Repository<Job>) {}

  async find(): Promise<Job[]> {
    return this.repository.find();
  }

  async findById(id: string): Promise<Job | null> {
    return this.repository.findOne({ where: { id } });
  }

  async findByTitle(title: string): Promise<Job | null> {
    return this.repository.findOne({ where: { title } });
  }

  async create(job: Partial<Job>): Promise<Job> {
    const newJob = this.repository.create(job);
    return this.repository.save(newJob);
  }

  async update(id: string, job: Partial<Job>): Promise<Job> {
    await this.repository.update(id, job);
    const updated = await this.findById(id);
    if (!updated) {
      throw new Error(`Job with id ${id} not found after update`);
    }
    return updated;
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  async saveOrUpdate(job: Partial<Job>): Promise<Job> {
    if (job.id) {
      return this.update(job.id, job);
    }
    return this.create(job);
  }
}
