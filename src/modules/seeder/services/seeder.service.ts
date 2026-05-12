import { Injectable, Inject } from '@nestjs/common';
import { faker } from '@faker-js/faker';
import * as path from 'path';
import * as fs from 'fs';
import { CsvReaderService, CsvRecord } from './csv-reader.service';
import type { IJobRepository } from '../../job/interfaces/job.repository.interface';
import { JOB_REPOSITORY_TOKEN } from '../../job/interfaces/job.repository.interface';
import type { ICandidateRepository } from '../../candidate/interfaces/candidate.repository.interface';
import { CANDIDATE_REPOSITORY_TOKEN } from '../../candidate/interfaces/candidate.repository.interface';
import type { IInterviewRepository } from '../../interview/interfaces/interview.repository.interface';
import { INTERVIEW_REPOSITORY_TOKEN } from '../../interview/interfaces/interview.repository.interface';

@Injectable()
export class SeederService {
  constructor(
    private readonly csvReaderService: CsvReaderService,
    @Inject(JOB_REPOSITORY_TOKEN) private readonly jobRepository: IJobRepository,
    @Inject(CANDIDATE_REPOSITORY_TOKEN) private readonly candidateRepository: ICandidateRepository,
    @Inject(INTERVIEW_REPOSITORY_TOKEN) private readonly interviewRepository: IInterviewRepository,
  ) {}

  async generateAndSeedData(recordCount: number = 1000): Promise<void> {
    console.log(`Generating ${recordCount} records...`);

    // Generate CSV records using faker
    const records = this.generateCsvRecords(recordCount);

    // Write to CSV file
    const csvPath = path.join(process.cwd(), 'data', 'recruiting-data.csv');
    this.ensureDataDirectory();
    await this.csvReaderService.writeCsvFile(csvPath, records);
    console.log(`CSV file written to: ${csvPath}`);

    // Seed database from CSV
    await this.seedDatabaseFromCsv(csvPath);
    console.log('Database seeding completed successfully!');
  }

  private generateCsvRecords(count: number): CsvRecord[] {
    const records: CsvRecord[] = [];
    const jobTitles = [
      'Senior Developer',
      'Backend Engineer',
      'Frontend Developer',
      'Full-Stack Developer',
      'DevOps Engineer',
      'Data Scientist',
      'Product Manager',
      'QA Engineer',
    ];

    for (let i = 0; i < count; i++) {
      records.push({
        jobTitle: faker.helpers.arrayElement(jobTitles),
        jobDescription: faker.lorem.paragraph(),
        candidateName: faker.person.fullName(),
        candidateEmail: faker.internet.email(),
        interviewDate: faker.date.future().toISOString().split('T')[0],
        result: faker.helpers.arrayElement(['Passed', 'Failed', 'Pending']),
      });
    }

    return records;
  }

  private async seedDatabaseFromCsv(csvPath: string): Promise<void> {
    const records = await this.csvReaderService.readCsvFile(csvPath);
    const jobMap = new Map();
    const candidateMap = new Map();

    console.log(`Processing ${records.length} records...`);

    for (const record of records) {
      try {
        // Find or create job
        let job = jobMap.get(record.jobTitle);
        if (!job) {
          job = await this.jobRepository.findByTitle(record.jobTitle);
          if (!job) {
            job = await this.jobRepository.create({
              title: record.jobTitle,
              description: record.jobDescription,
            });
          }
          jobMap.set(record.jobTitle, job);
        }

        // Find or create candidate
        let candidate = candidateMap.get(record.candidateEmail);
        if (!candidate) {
          candidate = await this.candidateRepository.findByEmail(record.candidateEmail);
          if (!candidate) {
            candidate = await this.candidateRepository.create({
              name: record.candidateName,
              email: record.candidateEmail,
            });
          }
          candidateMap.set(record.candidateEmail, candidate);
        }

        // Create interview
        const existingInterview = await this.interviewRepository.findByJobAndCandidate(job.id, candidate.id);
        if (!existingInterview) {
          await this.interviewRepository.create({
            jobId: job.id,
            candidateId: candidate.id,
            interviewDate: new Date(record.interviewDate),
            result: record.result,
          });
        }
      } catch (error) {
        console.error(`Error processing record:`, error);
        throw error;
      }
    }

    console.log(`Seeded ${records.length} interview records`);
  }

  private ensureDataDirectory(): void {
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
  }

  async getStats(): Promise<{ jobs: number; candidates: number; interviews: number }> {
    const jobs = await this.jobRepository.find();
    const candidates = await this.candidateRepository.find();
    const interviews = await this.interviewRepository.find();

    return {
      jobs: jobs.length,
      candidates: candidates.length,
      interviews: interviews.length,
    };
  }
}
