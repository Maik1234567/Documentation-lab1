"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InterviewModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const interview_entity_1 = require("./entities/interview.entity");
const interview_repository_1 = require("./repositories/interview.repository");
const interview_service_1 = require("./services/interview.service");
const interview_controller_1 = require("./controllers/interview.controller");
const interview_repository_interface_1 = require("./interfaces/interview.repository.interface");
const job_module_1 = require("../job/job.module");
const candidate_module_1 = require("../candidate/candidate.module");
let InterviewModule = class InterviewModule {
};
exports.InterviewModule = InterviewModule;
exports.InterviewModule = InterviewModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([interview_entity_1.Interview]), job_module_1.JobModule, candidate_module_1.CandidateModule],
        providers: [
            {
                provide: interview_repository_interface_1.INTERVIEW_REPOSITORY_TOKEN,
                useClass: interview_repository_1.InterviewRepository,
            },
            interview_service_1.InterviewService,
        ],
        controllers: [interview_controller_1.InterviewController],
        exports: [interview_service_1.InterviewService, interview_repository_interface_1.INTERVIEW_REPOSITORY_TOKEN],
    })
], InterviewModule);
//# sourceMappingURL=interview.module.js.map