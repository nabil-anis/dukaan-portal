
import type { Job, Application } from './types';
import { ApplicationStatus } from './types';

export const MOCK_JOBS: Job[] = [
  {
    id: 1,
    title: 'Frontend Engineer',
    company: {
      name: 'Innovate Inc.',
      logo: 'https://picsum.photos/seed/innovate/100/100',
      location: 'San Francisco, CA',
    },
    description: 'Join our team to build beautiful and responsive user interfaces using the latest web technologies.',
    category: 'Engineering',
    type: 'Full-time',
  },
  {
    id: 2,
    title: 'UX/UI Designer',
    company: {
      name: 'Creative Solutions',
      logo: 'https://picsum.photos/seed/creative/100/100',
      location: 'New York, NY',
    },
    description: 'Design intuitive and engaging user experiences for our suite of products. A strong portfolio is required.',
    category: 'Design',
    type: 'Full-time',
  },
  {
    id: 3,
    title: 'Data Science Intern',
    company: {
      name: 'DataDriven Co.',
      logo: 'https://picsum.photos/seed/data/100/100',
      location: 'Remote',
    },
    description: 'Work with our data science team to analyze large datasets and build predictive models.',
    category: 'Data Science',
    type: 'Internship',
  },
  {
    id: 4,
    title: 'Product Manager',
    company: {
      name: 'NextGen Products',
      logo: 'https://picsum.photos/seed/nextgen/100/100',
      location: 'Austin, TX',
    },
    description: 'Define product strategy, create roadmaps, and work with cross-functional teams to deliver amazing products.',
    category: 'Product',
    type: 'Full-time',
  },
   {
    id: 5,
    title: 'Backend Developer (Node.js)',
    company: {
      name: 'Innovate Inc.',
      logo: 'https://picsum.photos/seed/innovate/100/100',
      location: 'San Francisco, CA',
    },
    description: 'Responsible for managing the interchange of data between the server and the users.',
    category: 'Engineering',
    type: 'Full-time',
  },
  {
    id: 6,
    title: 'Marketing Specialist',
    company: {
      name: 'Creative Solutions',
      logo: 'https://picsum.photos/seed/creative/100/100',
      location: 'New York, NY',
    },
    description: 'Develop and execute marketing campaigns to drive user acquisition and brand awareness.',
    category: 'Marketing',
    type: 'Part-time',
  }
];

export const MOCK_APPLICATIONS: Application[] = [
  {
    id: 101,
    jobId: 2,
    studentName: 'Alice Johnson',
    resumeFileName: 'alice_resume.txt',
    resumeContent: 'Experienced UX/UI designer with a passion for creating user-centered designs.',
    status: ApplicationStatus.UnderReview,
    submittedDate: '2024-07-20',
    aiScore: 88,
  },
  {
    id: 102,
    jobId: 3,
    studentName: 'Bob Williams',
    resumeFileName: 'bob_w_resume.txt',
    resumeContent: 'Data science student with experience in Python, R, and machine learning.',
    status: ApplicationStatus.Submitted,
    submittedDate: '2024-07-22',
    aiScore: 75,
  }
];
