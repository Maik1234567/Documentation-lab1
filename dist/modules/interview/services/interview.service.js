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
exports.InterviewService = void 0;
const common_1 = require("@nestjs/common");
const interview_repository_interface_1 = require("../interfaces/interview.repository.interface");
let InterviewService = class InterviewService {
    interviewRepository;
    constructor(interviewRepository) {
        this.interviewRepository = interviewRepository;
    }
    async getAllInterviews() {
        return this.interviewRepository.find();
    }
    async getInterviewById(id) {
        return this.interviewRepository.findById(id);
    }
    async getInterviewByJobAndCandidate(jobId, candidateId) {
        return this.interviewRepository.findByJobAndCandidate(jobId, candidateId);
    }
    async createInterview(jobId, candidateId, interviewDate, result) {
        return this.interviewRepository.create({ jobId, candidateId, interviewDate, result });
    }
    async updateInterview(id, interviewDate, result) {
        return this.interviewRepository.update(id, { interviewDate, result });
    }
    async deleteInterview(id) {
        return this.interviewRepository.delete(id);
    }
    async saveOrUpdateInterview(interview) {
        return this.interviewRepository.saveOrUpdate(interview);
    }
    async findAll() {
        return this.interviewRepository.findAll();
    }
    async findByResult(result) {
        return this.interviewRepository.findByResult(result);
    }
};
exports.InterviewService = InterviewService;
exports.InterviewService = InterviewService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(interview_repository_interface_1.INTERVIEW_REPOSITORY_TOKEN)),
    __metadata("design:paramtypes", [Object])
], InterviewService);
//# sourceMappingURL=interview.service.js.map