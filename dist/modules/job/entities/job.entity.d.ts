import { Interview } from '../../interview/entities/interview.entity';
export declare class Job {
    id: string;
    title: string;
    description: string;
    interviews: Interview[];
}
