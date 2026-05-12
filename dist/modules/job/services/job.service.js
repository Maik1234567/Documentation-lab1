"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobService = void 0;
const common_1 = require("@nestjs/common");
const job_repository_interface_1 = require("../interfaces/job.repository.interface");
let JobService = class JobService {
    jobRepository;
    constructor(jobRepository) {
        this.jobRepository = jobRepository;
    }
    async getAllJobs() {
        return this.jobRepository.find();
    }
    async getJobById(id) {
        return this.jobRepository.findById(id);
    }
    async getJobByTitle(title) {
        return this.jobRepository.findByTitle(title);
    }
    async createJob(title, description) {
        return this.jobRepository.create({ title, description });
    }
    async updateJob(id, title, description) {
        return this.jobRepository.update(id, { title, description });
    }
    async deleteJob(id) {
        return this.jobRepository.delete(id);
    }
    async saveOrUpdateJob(job) {
        return this.jobRepository.saveOrUpdate(job);
    }
};
exports.JobService = JobService;
exports.JobService = JobService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(job_repository_interface_1.JOB_REPOSITORY_TOKEN)),
    __metadata("design:paramtypes", [Object])
], JobService);
//# sourceMappingURL=job.service.js.map