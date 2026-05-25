export type EducationLevel = '10th' | '12th' | 'Undergraduate' | 'Diploma';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'student';
  education?: EducationLevel;
  stream?: string;
  marks?: string;
  interests?: string[];
  skills?: string[];
  goals?: string[];
  savedCareers?: string[];
}

export interface Career {
  id: string;
  title: string;
  stream: 'Science' | 'Commerce' | 'Arts' | 'Any' | 'Diploma';
  category: 'Modern Tech' | 'Healthcare' | 'Business' | 'Creative Arts' | 'Public Service' | 'Engineering' | 'Finance';
  description: string;
  requiredSkills: string[];
  averageSalary: string;
  futureDemand: 'Very High' | 'High' | 'Medium';
  requiredEducation: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  growthIndex: number; // 1 to 100
  roadmapSteps: string[];
  jobOpportunities: string[];
  certifications: string[];
  colleges: string[];
}

export interface AssessmentFormInput {
  education: EducationLevel;
  stream: string;
  marks: string;
  favoriteSubjects: string[];
  interests: string[];
  skills: string[];
  hobbies: string[];
  careerGoals: string[];
  workStyle: 'Remote' | 'Office' | 'Hybrid' | 'Field Work';
  jobPreference: 'Government' | 'Private' | 'Entrepreneurship' | 'Non-profit';
  salaryExpectation: 'Moderate' | 'High' | 'Very High';
}

export interface AssessmentResult {
  id: string;
  timestamp: string;
  userInput: AssessmentFormInput;
  recommendedCareers: {
    careerId: string;
    matchPercentage: number;
    reason: string;
    customRoadmap?: string[];
  }[];
  aiCounselorComment: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
  status: 'Unread' | 'Read' | 'Resolved';
}

export interface SystemStats {
  userCount: number;
  recommendationCount: number;
  careerCount: number;
  popularCategories: { name: string; value: number }[];
  salaryDistribution: { range: string; count: number }[];
}
