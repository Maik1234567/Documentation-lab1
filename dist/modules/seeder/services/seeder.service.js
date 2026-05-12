"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeederService = void 0;
const common_1 = require("@nestjs/common");
const faker_1 = require("@faker-js/faker");
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
const csv_reader_service_1 = require("./csv-reader.service");
const job_repository_interface_1 = require("../../job/interfaces/job.repository.interface");
const candidate_repository_interface_1 = require("../../candidate/interfaces/candidate.repository.interface");
const interview_repository_interface_1 = require("../../interview/interfaces/interview.repository.interface");
let SeederService = class SeederService {
    csvReaderService;
    jobRepository;
    candidateRepository;
    interviewRepository;
    constructor(csvReaderService, jobRepository, candidateRepository, interviewRepository) {
        this.csvReaderService = csvReaderService;
        this.jobRepository = jobRepository;
        this.candidateRepository = candidateRepository;
        this.interviewRepository = interviewRepository;
    }
    async generateAndSeedData(recordCount = 1000) {
        console.log(`Generating ${recordCount} records...`);
        const records = this.generateCsvRecords(recordCount);
        const csvPath = path.join(process.cwd(), 'data', 'recruiting-data.csv');
        this.ensureDataDirectory();
        await this.csvReaderService.writeCsvFile(csvPath, records);
        console.log(`CSV file written to: ${csvPath}`);
        await this.seedDatabaseFromCsv(csvPath);
        console.log('Database seeding completed successfully!');
    }
    generateCsvRecords(count) {
        const records = [];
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
                jobTitle: faker_1.faker.helpers.arrayElement(jobTitles),
                jobDescription: faker_1.faker.lorem.paragraph(),
                candidateName: faker_1.faker.person.fullName(),
                candidateEmail: faker_1.faker.internet.email(),
                interviewDate: faker_1.faker.date.future().toISOString().split('T')[0],
                result: faker_1.faker.helpers.arrayElement(['Passed', 'Failed', 'Pending']),
            });
        }
        return records;
    }
    async seedDatabaseFromCsv(csvPath) {
        const records = await this.csvReaderService.readCsvFile(csvPath);
        const jobMap = new Map();
        const candidateMap = new Map();
        console.log(`Processing ${records.length} records...`);
        for (const record of records) {
            try {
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
                const existingInterview = await this.interviewRepository.findByJobAndCandidate(job.id, candidate.id);
                if (!existingInterview) {
                    await this.interviewRepository.create({
                        jobId: job.id,
                        candidateId: candidate.id,
                        interviewDate: new Date(record.interviewDate),
                        result: record.result,
                    });
                }
            }
            catch (error) {
                console.error(`Error processing record:`, error);
                throw error;
            }
        }
        console.log(`Seeded ${records.length} interview records`);
    }
    ensureDataDirectory() {
        const dataDir = path.join(process.cwd(), 'data');
        if (!fs.existsSync(dataDir)) {
            fs.mkdirSync(dataDir, { recursive: true });
        }
    }
    async getStats() {
        const jobs = await this.jobRepository.find();
        const candidates = await this.candidateRepository.find();
        const interviews = await this.interviewRepository.find();
        return {
            jobs: jobs.length,
            candidates: candidates.length,
            interviews: interviews.length,
        };
    }
};
exports.SeederService = SeederService;
exports.SeederService = SeederService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(job_repository_interface_1.JOB_REPOSITORY_TOKEN)),
    __param(2, (0, common_1.Inject)(candidate_repository_interface_1.CANDIDATE_REPOSITORY_TOKEN)),
    __param(3, (0, common_1.Inject)(interview_repository_interface_1.INTERVIEW_REPOSITORY_TOKEN)),
    __metadata("design:paramtypes", [csv_reader_service_1.CsvReaderService, Object, Object, Object])
], SeederService);
//# sourceMappingURL=seeder.service.js.map