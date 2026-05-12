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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CandidateRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const candidate_entity_1 = require("../entities/candidate.entity");
let CandidateRepository = class CandidateRepository {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async find() {
        return this.repository.find();
    }
    async findById(id) {
        return this.repository.findOne({ where: { id } });
    }
    async findByEmail(email) {
        return this.repository.findOne({ where: { email } });
    }
    async create(candidate) {
        const newCandidate = this.repository.create(candidate);
        return this.repository.save(newCandidate);
    }
    async update(id, candidate) {
        await this.repository.update(id, candidate);
        const updated = await this.findById(id);
        if (!updated) {
            throw new Error(`Candidate with id ${id} not found after update`);
        }
        return updated;
    }
    async delete(id) {
        await this.repository.delete(id);
    }
    async saveOrUpdate(candidate) {
        if (candidate.id) {
            return this.update(candidate.id, candidate);
        }
        return this.create(candidate);
    }
};
exports.CandidateRepository = CandidateRepository;
exports.CandidateRepository = CandidateRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(candidate_entity_1.Candidate)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object])
], CandidateRepository);
//# sourceMappingURL=candidate.repository.js.map