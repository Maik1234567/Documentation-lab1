import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { InterviewService } from '../services/interview.service';
import { Interview } from '../entities/interview.entity';

@Controller('interviews')
export class InterviewController {
  constructor(private readonly interviewService: InterviewService) {}

  @Get()
  async getAllInterviews(): Promise<Interview[]> {
    return this.interviewService.getAllInterviews();
  }

  @Get(':id')
  async getInterviewById(@Param('id') id: string): Promise<Interview | null> {
    return this.interviewService.getInterviewById(id);
  }

  @Post()
  async createInterview(
    @Body() body: { jobId: string; candidateId: string; interviewDate: Date; result: string },
  ): Promise<Interview> {
    return this.interviewService.createInterview(body.jobId, body.candidateId, body.interviewDate, body.result);
  }

  @Put(':id')
  async updateInterview(@Param('id') id: string, @Body() body: { interviewDate: Date; result: string }): Promise<Interview> {
    return this.interviewService.updateInterview(id, body.interviewDate, body.result);
  }

  @Delete(':id')
  async deleteInterview(@Param('id') id: string): Promise<void> {
    return this.interviewService.deleteInterview(id);
  }
}
