export interface Job {
  id: string;
  company: string;
  title: string;
  description: string;
  hourlyWage: number;
  region: string;
  workHours: string;
  visaRequired: string[];
  koreanDifficulty: 'beginner' | 'intermediate' | 'advanced';
  rating: number;
  reviews: { user: string; comment: string; rating: number }[];
}

export interface ResumeData {
  name: string;
  birth: string;
  phone: string;
  email: string;
  school: string;
  major: string;
  entryYear: string;
  graduateStatus: string;
  koreanLevel: string;
  englishLevel: string;
  intro: string;
}

export interface User {
  id: string;
  email: string;
  basicInfo: {
    desiredJob: string;
    weeklyHours: string;
    region: string;
    minWage: number;
    visaType: string;
    koreanLevel: 'beginner' | 'intermediate' | 'advanced';
  };
  resume?: ResumeData;
  applications: string[];
  favorites: string[];
}

export interface Mentor {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  field: string;
  reviews: { user: string; comment: string; rating: number }[];
}
