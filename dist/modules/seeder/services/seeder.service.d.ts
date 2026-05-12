import { CsvReaderService } from './csv-reader.service';
import type { IJobRepository } from '../../job/interfaces/job.repository.interface';
import type { ICandidateRepository } from '../../candidate/interfaces/candidate.repository.interface';
import type { IInterviewRepository } from '../../interview/interfaces/interview.repository.interface';
export declare class SeederService {
    private readonly csvReaderService;
    private readonly jobRepository;
    private readonly candidateRepository;
    private readonly interviewRepository;
    constructor(csvReaderService: CsvReaderService, jobRepository: IJobRepository, candidateRepository: ICandidateRepository, interviewRepository: IInterviewRepository);
    generateAndSeedData(recordCount?: number): Promise<void>;
    private generateCsvRecords;
    private seedDatabaseFromCsv;
    private ensureDataDirectory;
    getStats(): Promise<{
        jobs: number;
        candidates: number;
        interviews: number;
    }>;
}
