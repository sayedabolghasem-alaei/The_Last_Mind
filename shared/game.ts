export type RegionId = string;
export type StageId = string;
export type PuzzleId = string;

export type StageKind = "normal" | "boss";
export type TimerScope = "stage" | "puzzle";
export type PuzzleType =
  | "text"
  | "single-choice"
  | "multiple-choice"
  | "image"
  | "matching"
  | "ordering"
  | "numeric";

export type AnswerPayload =
  | { type: "text"; value: string }
  | { type: "numeric"; value: number }
  | { type: "choice"; optionIds: string[] }
  | { type: "matching"; pairs: Array<{ leftId: string; rightId: string }> }
  | { type: "ordering"; itemIds: string[] };

export interface PuzzleDefinition {
  id: PuzzleId;
  type: PuzzleType;
  title: string;
  prompt: string;
  timeLimitSeconds?: number;
  points?: number;
  // Correct answers stay on the server; this field is for UI rendering only.
  options?: Array<{ id: string; label: string; imageUrl?: string }>;
}

export interface StageDefinition {
  id: StageId;
  regionId: RegionId;
  title: string;
  kind: StageKind;
  order: number;
  timerScope: TimerScope;
  timeLimitSeconds: number;
  maxLives: number;
  failOnWrongAnswer: boolean;
  puzzles: PuzzleDefinition[];
}

export interface RegionDefinition {
  id: RegionId;
  title: string;
  description?: string;
  order: number;
  stages: StageDefinition[];
}

export type RunStatus = "ready" | "active" | "completed" | "failed" | "expired";

export interface StageRun {
  runId: string;
  stageId: StageId;
  status: RunStatus;
  currentPuzzleIndex: number;
  livesRemaining: number;
  startedAt: string;
  deadlineAt: string;
  puzzleDeadlineAt?: string;
}

export interface StageProgress {
  stageId: StageId;
  completed: boolean;
  bestScore: number;
  attempts: number;
  unlocked: boolean;
}

export interface WorldStageSummary {
  id: StageId;
  regionId: RegionId;
  title: string;
  kind: StageKind;
  order: number;
}

export interface WorldRegionSummary {
  id: RegionId;
  title: string;
  description?: string;
  order: number;
  stages: WorldStageSummary[];
}

export interface RegionProgress {
  regionId: RegionId;
  unlocked: boolean;
  completed: boolean;
  stages: StageProgress[];
}

export interface WorldSnapshot {
  regions: WorldRegionSummary[];
  progress: RegionProgress[];
  currentRegionId: RegionId;
  currentStageId: StageId;
}

export interface StartStageResponse {
  run: StageRun;
  puzzle: PuzzleDefinition;
}

export interface SubmitAnswerRequest {
  answer: AnswerPayload;
}

export interface SubmitAnswerResponse {
  correct: boolean;
  explanation?: string;
  run: StageRun;
  nextPuzzle?: PuzzleDefinition;
  stageCompleted: boolean;
  score: number;
}
