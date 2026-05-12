import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { CandidateService } from '../services/candidate.service';
import { Candidate } from '../entities/candidate.entity';

@Controller('candidates')
export class CandidateController {
  constructor(private readonly candidateService: CandidateService) {}

  @Get()
  async getAllCandidates(): Promise<Candidate[]> {
    return this.candidateService.getAllCandidates();
  }

  @Get(':id')
  async getCandidateById(@Param('id') id: string): Promise<Candidate | null> {
    return this.candidateService.getCandidateById(id);
  }

  @Post()
  async createCandidate(@Body() body: { name: string; email: string }): Promise<Candidate> {
    return this.candidateService.createCandidate(body.name, body.email);
  }

  @Put(':id')
  async updateCandidate(@Param('id') id: string, @Body() body: { name: string; email: string }): Promise<Candidate> {
    return this.candidateService.updateCandidate(id, body.name, body.email);
  }

  @Delete(':id')
  async deleteCandidate(@Param('id') id: string): Promise<void> {
    return this.candidateService.deleteCandidate(id);
  }
}
