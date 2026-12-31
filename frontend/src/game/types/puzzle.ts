export type PuzzleType =
  | "multiple-choice"
  | "text-input"
  | "number-input"
  | "ordering"
  | "image-selection"
  | "memory"
  | "matching";

export type Difficulty = "easy" | "medium" | "hard";

export interface PuzzleOption {
  id: string;
  text: string;
}

export interface Puzzle {
  id: string;
  regionId: string;
  type: PuzzleType;
  difficulty: Difficulty;
  prompt: string;
  options?: PuzzleOption[];
  suggestedTimeSeconds: number;
  baseScore: number;
  tags: string[];
}
