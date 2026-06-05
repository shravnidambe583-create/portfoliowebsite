export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'Systems' | 'Web Dev' | 'AI / ML' | 'Algorithms';
  techStack: string[];
  keyFeatures: string[];
  githubUrl?: string;
  liveUrl?: string;
  complexity: 'High' | 'Medium' | 'Core'; // CSE difficulty
  architectureImg?: string;
}

export interface Skill {
  name: string;
  category: 'Languages' | 'Core CS Pillars' | 'Web Development' | 'Tools & Cloud';
  level: number; // 0 - 100
  iconName: string; // Lucide icon reference
  subtopics: string[];
  shortDescription: string;
}

export interface CodingProfile {
  platform: string;
  username: string;
  rating: string;
  solvedCount: number;
  badge: string;
  colorClass: string;
  globalRank?: string;
  url: string;
}

export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}
