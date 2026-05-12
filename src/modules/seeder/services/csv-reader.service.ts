import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as csv from 'fast-csv';

export interface CsvRecord {
  jobTitle: string;
  jobDescription: string;
  candidateName: string;
  candidateEmail: string;
  interviewDate: string;
  result: string;
}

@Injectable()
export class CsvReaderService {
  async readCsvFile(filePath: string): Promise<CsvRecord[]> {
    return new Promise((resolve, reject) => {
      const records: CsvRecord[] = [];

      fs.createReadStream(filePath)
        .pipe(csv.parse({ headers: true }))
        .on('data', (row: CsvRecord) => {
          records.push(row);
        })
        .on('end', () => {
          resolve(records);
        })
        .on('error', (error) => {
          reject(error);
        });
    });
  }

  async writeCsvFile(filePath: string, records: CsvRecord[]): Promise<void> {
    return new Promise((resolve, reject) => {
      const stream = fs.createWriteStream(filePath);

      csv
        .write(records, { headers: true })
        .pipe(stream)
        .on('finish', () => {
          resolve();
        })
        .on('error', (error) => {
          reject(error);
        });
    });
  }
}
