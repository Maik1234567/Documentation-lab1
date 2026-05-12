import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Interview } from '../../interview/entities/interview.entity';

@Entity('candidates')
export class Candidate {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255 })
  email: string;

  @OneToMany(() => Interview, (interview) => interview.candidate, { cascade: true })
  interviews: Interview[];
}
