
export type AppState = 'hero' | 'quiz' | 'transition' | 'result';

export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: number;
  text: string;
  type: 'single' | 'checklist';
  options: Option[];
  checklistItems?: string[];
  feedback?: string;
  microReforco?: string;
}

export interface QuizTransition {
  afterQuestion: number;
  message: string;
}
