import { Candidate } from '../entities/candidate.entity';
export interface ICandidateRepository {
    find(): Promise<Candidate[]>;
    findById(id: string): Promise<Candidate | null>;
    findByEmail(email: string): Promise<Candidate | null>;
    create(candidate: Partial<Candidate>): Promise<Candidate>;
    update(id: string, candidate: Partial<Candidate>): Promise<Candidate>;
    delete(id: string): Promise<void>;
    saveOrUpdate(candidate: Partial<Candidate>): Promise<Candidate>;
}
export declare const CANDIDATE_REPOSITORY_TOKEN: unique symbol;
