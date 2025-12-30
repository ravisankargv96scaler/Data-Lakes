export enum TabId {
  CONCEPT = 'CONCEPT',
  SCHEMA = 'SCHEMA',
  ARCHITECTURE = 'ARCHITECTURE',
  SWAMP = 'SWAMP',
  USE_CASES = 'USE_CASES',
  QUIZ = 'QUIZ',
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface UseCaseScenario {
  id: number;
  text: string;
  correctZone: 'LAKE' | 'WAREHOUSE';
  explanation: string;
}

export interface IconProps {
  className?: string;
  size?: number;
  color?: string;
}