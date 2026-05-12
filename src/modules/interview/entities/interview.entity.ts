import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Job } from '../../job/entities/job.entity';
import { Candidate } from '../../candidate/entities/candidate.entity';

@Entity('interviews')
export class Interview {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  jobId: string;

  @Column({ type: 'uuid' })
  candidateId: string;

  @Column({ type: 'timestamp' })
  interviewDate: Date;

  @Column({ type: 'varchar', length: 50 })
  result: string; // e.g., "Passed", "Failed", "Pending"

  @ManyToOne(() => Job, (job) => job.interviews, { eager: true })
  @JoinColumn({ name: 'jobId' })
  job: Job;

  @ManyToOne(() => Candidate, (candidate) => candidate.interviews, { eager: true })
  @JoinColumn({ name: 'candidateId' })
  candidate: Candidate;
}
