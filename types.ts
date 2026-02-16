
export enum QuestionType {
  SINGLE_CHOICE = 'SINGLE_CHOICE',
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  TRUE_FALSE = 'TRUE_FALSE'
}

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string;
  options: string[];
  correctAnswers: number[]; // Indices of correct options
  explanation: string;
}

export interface TenseMission {
  id: string;
  title: string;
  description: string;
  structure: string; // New: Grammar structure (e.g. S + V1)
  usage: string;     // New: Short usage tip
  color: string;
  questions: Question[];
}

export interface UserProgress {
  missionId: string;
  completed: boolean;
  highScore: number;
}
