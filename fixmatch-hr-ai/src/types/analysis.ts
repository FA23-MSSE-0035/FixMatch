export interface EducationAnalysis {
  score: number;
  candidateEducation: string;
  requiredEducation: string;
  analysis: string;
  gaps: string[];
  strengths: string[];
}

export interface SkillsAnalysis {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  additionalSkills: string[];
  analysis: string;
}

export interface ExperienceAnalysis {
  score: number;
  candidateExperience: string;
  requiredExperience: string;
  relevantExperience: string[];
  analysis: string;
  gaps: string[];
}

export interface ResumeAnalysis {
  overallScore: number;
  education: EducationAnalysis;
  skills: SkillsAnalysis;
  experience: ExperienceAnalysis;
  summary: string;
  recommendations: string[];
  keyStrengths: string[];
  areasOfImprovement: string[];
}
