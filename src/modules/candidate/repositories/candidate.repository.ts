import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Candidate } from '../entities/candidate.entity';
import { ICandidateRepository } from '../interfaces/candidate.repository.interface';

@Injectable()
export class CandidateRepository implements ICandidateRepository {
  constructor(@InjectRepository(Candidate) private repository: Repository<Candidate>) {}

  async find(): Promise<Candidate[]> {
    return this.repository.find();
  }

  async findById(id: string): Promise<Candidate | null> {
    return this.repository.findOne({ where: { id } });
  }

  async findByEmail(email: string): Promise<Candidate | null> {
    return this.repository.findOne({ where: { email } });
  }

  async create(candidate: Partial<Candidate>): Promise<Candidate> {
    const newCandidate = this.repository.create(candidate);
    return this.repository.save(newCandidate);
  }

  async update(id: string, candidate: Partial<Candidate>): Promise<Candidate> {
    await this.repository.update(id, candidate);
    const updated = await this.findById(id);
    if (!updated) {
      throw new Error(`Candidate with id ${id} not found after update`);
    }
    return updated;
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  async saveOrUpdate(candidate: Partial<Candidate>): Promise<Candidate> {
    if (candidate.id) {
      return this.update(candidate.id, candidate);
    }
    return this.create(candidate);
  }
}
