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
exports.InterviewController = void 0;
const common_1 = require("@nestjs/common");
const interview_service_1 = require("../services/interview.service");
const job_service_1 = require("../../job/services/job.service");
const candidate_service_1 = require("../../candidate/services/candidate.service");
let InterviewController = class InterviewController {
    interviewService;
    jobService;
    candidateService;
    constructor(interviewService, jobService, candidateService) {
        this.interviewService = interviewService;
        this.jobService = jobService;
        this.candidateService = candidateService;
    }
    root() {
        return;
    }
    async index(result) {
        const interviews = result
            ? await this.interviewService.findByResult(result)
            : await this.interviewService.findAll();
        return {
            title: 'Інтерв\'ю',
            interviews,
            results: ['Passed', 'Failed', 'Pending'],
            selectedResult: result ?? '',
        };
    }
    async newForm() {
        const [jobs, candidates] = await Promise.all([
            this.jobService.getAllJobs(),
            this.candidateService.getAllCandidates(),
        ]);
        return {
            title: 'Нове інтерв\'ю',
            results: ['Passed', 'Failed', 'Pending'],
            jobs: jobs.slice(0, 50),
            candidates: candidates.slice(0, 50),
        };
    }
    async show(id) {
        const interview = await this.interviewService.getInterviewById(id);
        if (!interview) {
            throw new common_1.NotFoundException(`Інтерв'ю ${id} не знайдено`);
        }
        return { title: 'Деталі інтерв\'ю', interview };
    }
    async editForm(id) {
        const interview = await this.interviewService.getInterviewById(id);
        if (!interview) {
            throw new common_1.NotFoundException(`Інтерв'ю ${id} не знайдено`);
        }
        return {
            title: 'Редагування інтерв\'ю',
            interview,
            results: ['Passed', 'Failed', 'Pending'],
        };
    }
    async create(body, res) {
        await this.interviewService.createInterview(body.jobId, body.candidateId, new Date(body.interviewDate), body.result);
        res.redirect('/interviews');
    }
    async update(id, body, res) {
        await this.interviewService.updateInterview(id, new Date(body.interviewDate), body.result);
        res.redirect(`/interviews/${id}`);
    }
    async remove(id, res) {
        await this.interviewService.deleteInterview(id);
        res.redirect('/interviews');
    }
};
exports.InterviewController = InterviewController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.Redirect)('/interviews', 302),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], InterviewController.prototype, "root", null);
__decorate([
    (0, common_1.Get)('interviews'),
    (0, common_1.Render)('interviews/index'),
    __param(0, (0, common_1.Query)('result')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], InterviewController.prototype, "index", null);
__decorate([
    (0, common_1.Get)('interviews/new'),
    (0, common_1.Render)('interviews/create'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], InterviewController.prototype, "newForm", null);
__decorate([
    (0, common_1.Get)('interviews/:id'),
    (0, common_1.Render)('interviews/show'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], InterviewController.prototype, "show", null);
__decorate([
    (0, common_1.Get)('interviews/:id/edit'),
    (0, common_1.Render)('interviews/edit'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], InterviewController.prototype, "editForm", null);
__decorate([
    (0, common_1.Post)('interviews'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], InterviewController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('interviews/:id/update'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], InterviewController.prototype, "update", null);
__decorate([
    (0, common_1.Post)('interviews/:id/delete'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], InterviewController.prototype, "remove", null);
exports.InterviewController = InterviewController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [interview_service_1.InterviewService,
        job_service_1.JobService,
        candidate_service_1.CandidateService])
], InterviewController);
//# sourceMappingURL=interview.controller.js.map