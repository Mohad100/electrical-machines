export interface QuizQuestion {
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface Topic {
  name: string;
  description: string;
  icon: JSX.Element;
  explanationContent: string;
  quizContent: QuizQuestion[];
}

export type View = 'topicSelector' | 'explanation' | 'quiz';

export interface ViewState {
    view: View;
    topic: Topic | null;
}
