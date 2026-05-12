import { CandidateService } from '../services/candidate.service';
import { Candidate } from '../entities/candidate.entity';
export declare class CandidateController {
    private readonly candidateService;
    constructor(candidateService: CandidateService);
    getAllCandidates(): Promise<Candidate[]>;
    getCandidateById(id: string): Promise<Candidate | null>;
    createCandidate(body: {
        name: string;
        email: string;
    }): Promise<Candidate>;
    updateCandidate(id: string, body: {
        name: string;
        email: string;
    }): Promise<Candidate>;
    deleteCandidate(id: string): Promise<void>;
}
