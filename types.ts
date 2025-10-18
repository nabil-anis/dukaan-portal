
export enum UserType {
  Student = 'Student',
  Recruiter = 'Recruiter',
}

export interface Company {
  name: string;
  logo: string;
  location: string;
}

export interface Job {
  id: number;
  title: string;
  company: Company;
  description: string;
  category: string;
  type: 'Full-time' | 'Part-time' | 'Internship';
}

export enum ApplicationStatus {
  Submitted = 'Submitted',
  UnderReview = 'Under Review',
  Interviewing = 'Interviewing',
  Offered = 'Offered',
  Rejected = 'Rejected',
}

export interface Application {
  id: number;
  jobId: number;
  studentName: string;
  resumeFileName: string;
  resumeContent: string; // Storing content for simplicity, in a real app this would be a URL
  status: ApplicationStatus;
  submittedDate: string;
  aiScore?: number;
}

export interface ResumeFeedback {
  score: number;
  suggestions: string[];
}
