import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Interview } from '../../interview/entities/interview.entity';

@Entity('jobs')
export class Job {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @OneToMany(() => Interview, (interview) => interview.job, { cascade: true })
  interviews: Interview[];
}
