import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { JobService } from '../services/job.service';
import { Job } from '../entities/job.entity';

@Controller('jobs')
export class JobController {
  constructor(private readonly jobService: JobService) {}

  @Get()
  async getAllJobs(): Promise<Job[]> {
    return this.jobService.getAllJobs();
  }

  @Get(':id')
  async getJobById(@Param('id') id: string): Promise<Job | null> {
    return this.jobService.getJobById(id);
  }

  @Post()
  async createJob(@Body() body: { title: string; description: string }): Promise<Job> {
    return this.jobService.createJob(body.title, body.description);
  }

  @Put(':id')
  async updateJob(@Param('id') id: string, @Body() body: { title: string; description: string }): Promise<Job> {
    return this.jobService.updateJob(id, body.title, body.description);
  }

  @Delete(':id')
  async deleteJob(@Param('id') id: string): Promise<void> {
    return this.jobService.deleteJob(id);
  }
}
