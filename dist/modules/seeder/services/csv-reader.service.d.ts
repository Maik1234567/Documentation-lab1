export interface CsvRecord {
    jobTitle: string;
    jobDescription: string;
    candidateName: string;
    candidateEmail: string;
    interviewDate: string;
    result: string;
}
export declare class CsvReaderService {
    readCsvFile(filePath: string): Promise<CsvRecord[]>;
    writeCsvFile(filePath: string, records: CsvRecord[]): Promise<void>;
}
