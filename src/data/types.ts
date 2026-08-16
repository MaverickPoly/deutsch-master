export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface GrammarTopic {
  id: string;
  title: string;
  titleDe: string;
  category: string;
  difficulty: Difficulty;
  summary: string;
  content: string;
  examples: { de: string; en: string; note?: string }[];
  tips?: string[];
}

export interface Lesson {
  id: string;
  title: string;
  titleDe: string;
  level: Difficulty;
  order: number;
  description: string;
  objectives: string[];
  content: string;
  keyVocab: string[];
  exercises?: {
    type: "fill" | "multiple" | "translate";
    question: string;
    options?: string[];
    answer: string;
  }[];
}

export interface VocabWord {
  id: string;
  german: string;
  english: string;
  gender?: "m" | "f" | "n"; // der / die / das
  plural?: string;
  category: string;
  exampleDe?: string;
  exampleEn?: string;
  pronunciation?: string;
  level: Difficulty;
  tags?: string[];
}

export interface Category {
  id: string;
  name: string;
  nameDe: string;
  icon: string;
  description: string;
}
