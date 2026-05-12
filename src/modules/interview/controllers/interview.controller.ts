import {
  Controller,
  Get,
  Post,
  Param,
  Query,
  Body,
  Render,
  Redirect,
  Res,
  NotFoundException,
} from '@nestjs/common';
import type { Response } from 'express';
import { InterviewService } from '../services/interview.service';
import { JobService } from '../../job/services/job.service';
import { CandidateService } from '../../candidate/services/candidate.service';

@Controller()
export class InterviewController {
  constructor(
    private readonly interviewService: InterviewService,
    private readonly jobService: JobService,
    private readonly candidateService: CandidateService,
  ) {}

  @Get()
  @Redirect('/interviews', 302)
  root() {
    return;
  }

  @Get('interviews')
  @Render('interviews/index')
  async index(@Query('result') result?: string) {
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

  @Get('interviews/new')
  @Render('interviews/create')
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

  @Get('interviews/:id')
  @Render('interviews/show')
  async show(@Param('id') id: string) {
    const interview = await this.interviewService.getInterviewById(id);
    if (!interview) {
      throw new NotFoundException(`Інтерв'ю ${id} не знайдено`);
    }
    return { title: 'Деталі інтерв\'ю', interview };
  }

  @Get('interviews/:id/edit')
  @Render('interviews/edit')
  async editForm(@Param('id') id: string) {
    const interview = await this.interviewService.getInterviewById(id);
    if (!interview) {
      throw new NotFoundException(`Інтерв'ю ${id} не знайдено`);
    }

    return {
      title: 'Редагування інтерв\'ю',
      interview,
      results: ['Passed', 'Failed', 'Pending'],
    };
  }

  @Post('interviews')
  async create(
    @Body() body: { jobId: string; candidateId: string; interviewDate: string; result: string },
    @Res() res: Response,
  ) {
    await this.interviewService.createInterview(
      body.jobId,
      body.candidateId,
      new Date(body.interviewDate),
      body.result,
    );
    res.redirect('/interviews');
  }

  @Post('interviews/:id/update')
  async update(
    @Param('id') id: string,
    @Body() body: { interviewDate: string; result: string },
    @Res() res: Response,
  ) {
    await this.interviewService.updateInterview(id, new Date(body.interviewDate), body.result);
    res.redirect(`/interviews/${id}`);
  }

  @Post('interviews/:id/delete')
  async remove(@Param('id') id: string, @Res() res: Response) {
    await this.interviewService.deleteInterview(id);
    res.redirect('/interviews');
  }
}
