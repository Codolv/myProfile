import data from './personalData.json';

export interface PersonalData {
  personalInfo: {
    name: string;
    title: string;
    location: string;
    email: string;
    availability: string;
    description: string;
  };
  skills: {
    languages: { name: string; level: number }[];
    frameworks: { name: string; level: number }[];
    tools: { name: string; level: number }[];
    methods: string[];
  };
  experience: {
    company: string;
    position: string;
    period: string;
    description: string;
    technologies: string[];
  }[];
  education: {
    period: string;
    institution: string;
    degree: string;
    details?: string;
  }[];
  certifications: {
    date: string;
    title: string;
  }[];
  workPhilosophy: string[];
}

// Single source of truth: personalData.json (also used by scripts/generate-cv.mjs).
// Edit the JSON file, not this one.
export const personalData: PersonalData = data;

export default personalData;
