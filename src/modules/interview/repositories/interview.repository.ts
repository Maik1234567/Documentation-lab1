import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Interview } from '../entities/interview.entity';
import { IInterviewRepository } from '../interfaces/interview.repository.interface';

@Injectable()
export class InterviewRepository implements IInterviewRepository {
  constructor(@InjectRepository(Interview) private repository: Repository<Interview>) {}

  async find(): Promise<Interview[]> {
    return this.repository.find();
  }

  async findById(id: string): Promise<Interview | null> {
    return this.repository.findOne({ where: { id } });
  }

  async findByJobAndCandidate(jobId: string, candidateId: string): Promise<Interview | null> {
    return this.repository.findOne({ where: { jobId, candidateId } });
  }

  async create(interview: Partial<Interview>): Promise<Interview> {
    const newInterview = this.repository.create(interview);
    return this.repository.save(newInterview);
  }

  async update(id: string, interview: Partial<Interview>): Promise<Interview> {
    await this.repository.update(id, interview);
    const updated = await this.findById(id);
    if (!updated) {
      throw new Error(`Interview with id ${id} not found after update`);
    }
    return updated;
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  async saveOrUpdate(interview: Partial<Interview>): Promise<Interview> {
    if (interview.id) {
      return this.update(interview.id, interview);
    }
    return this.create(interview);
  }

  async findAll(): Promise<Interview[]> {
    return this.repository.find({
      relations: ['job', 'candidate'],
      order: { interviewDate: 'DESC' },
    });
  }

  async findByResult(result: string): Promise<Interview[]> {
    return this.repository.find({
      where: { result },
      relations: ['job', 'candidate'],
      order: { interviewDate: 'DESC' },
    });
  }
}

