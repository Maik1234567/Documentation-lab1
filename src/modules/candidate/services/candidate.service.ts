import { Injectable, Inject } from '@nestjs/common';
import type { ICandidateRepository } from '../interfaces/candidate.repository.interface';
import { CANDIDATE_REPOSITORY_TOKEN } from '../interfaces/candidate.repository.interface';
import { Candidate } from '../entities/candidate.entity';

@Injectable()
export class CandidateService {
  constructor(@Inject(CANDIDATE_REPOSITORY_TOKEN) private readonly candidateRepository: ICandidateRepository) {}

  async getAllCandidates(): Promise<Candidate[]> {
    return this.candidateRepository.find();
  }

  async getCandidateById(id: string): Promise<Candidate | null> {
    return this.candidateRepository.findById(id);
  }

  async getCandidateByEmail(email: string): Promise<Candidate | null> {
    return this.candidateRepository.findByEmail(email);
  }

  async createCandidate(name: string, email: string): Promise<Candidate> {
    return this.candidateRepository.create({ name, email });
  }

  async updateCandidate(id: string, name: string, email: string): Promise<Candidate> {
    return this.candidateRepository.update(id, { name, email });
  }

  async deleteCandidate(id: string): Promise<void> {
    return this.candidateRepository.delete(id);
  }

  async saveOrUpdateCandidate(candidate: Partial<Candidate>): Promise<Candidate> {
    return this.candidateRepository.saveOrUpdate(candidate);
  }
}
