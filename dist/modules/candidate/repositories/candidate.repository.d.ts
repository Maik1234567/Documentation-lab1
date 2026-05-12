import { Repository } from 'typeorm';
import { Candidate } from '../entities/candidate.entity';
import { ICandidateRepository } from '../interfaces/candidate.repository.interface';
export declare class CandidateRepository implements ICandidateRepository {
    private repository;
    constructor(repository: Repository<Candidate>);
    find(): Promise<Candidate[]>;
    findById(id: string): Promise<Candidate | null>;
    findByEmail(email: string): Promise<Candidate | null>;
    create(candidate: Partial<Candidate>): Promise<Candidate>;
    update(id: string, candidate: Partial<Candidate>): Promise<Candidate>;
    delete(id: string): Promise<void>;
    saveOrUpdate(candidate: Partial<Candidate>): Promise<Candidate>;
}
