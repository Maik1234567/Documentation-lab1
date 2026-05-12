import { Interview } from '../../interview/entities/interview.entity';
export declare class Candidate {
    id: string;
    name: string;
    email: string;
    interviews: Interview[];
}
