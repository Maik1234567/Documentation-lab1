import type { ICandidateRepository } from '../interfaces/candidate.repository.interface';
import { Candidate } from '../entities/candidate.entity';
export declare class CandidateService {
    private readonly candidateRepository;
    constructor(candidateRepository: ICandidateRepository);
    getAllCandidates(): Promise<Candidate[]>;
    getCandidateById(id: string): Promise<Candidate | null>;
    getCandidateByEmail(email: string): Promise<Candidate | null>;
    createCandidate(name: string, email: string): Promise<Candidate>;
    updateCandidate(id: string, name: string, email: string): Promise<Candidate>;
    deleteCandidate(id: string): Promise<void>;
    saveOrUpdateCandidate(candidate: Partial<Candidate>): Promise<Candidate>;
}
