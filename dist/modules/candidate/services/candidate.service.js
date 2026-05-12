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
exports.CandidateService = void 0;
const common_1 = require("@nestjs/common");
const candidate_repository_interface_1 = require("../interfaces/candidate.repository.interface");
let CandidateService = class CandidateService {
    candidateRepository;
    constructor(candidateRepository) {
        this.candidateRepository = candidateRepository;
    }
    async getAllCandidates() {
        return this.candidateRepository.find();
    }
    async getCandidateById(id) {
        return this.candidateRepository.findById(id);
    }
    async getCandidateByEmail(email) {
        return this.candidateRepository.findByEmail(email);
    }
    async createCandidate(name, email) {
        return this.candidateRepository.create({ name, email });
    }
    async updateCandidate(id, name, email) {
        return this.candidateRepository.update(id, { name, email });
    }
    async deleteCandidate(id) {
        return this.candidateRepository.delete(id);
    }
    async saveOrUpdateCandidate(candidate) {
        return this.candidateRepository.saveOrUpdate(candidate);
    }
};
exports.CandidateService = CandidateService;
exports.CandidateService = CandidateService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(candidate_repository_interface_1.CANDIDATE_REPOSITORY_TOKEN)),
    __metadata("design:paramtypes", [Object])
], CandidateService);
//# sourceMappingURL=candidate.service.js.map