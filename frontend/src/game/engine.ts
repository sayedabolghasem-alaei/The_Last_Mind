import type {
  AnswerPayload,
  StageDefinition,
  StageRun,
  SubmitAnswerResponse,
} from "../../../shared/game";

export type EngineEvent =
  | { type: "ANSWER_RESULT"; correct: boolean; now: Date }
  | { type: "TICK"; now: Date }
  | { type: "ABANDON"; now: Date };

export interface EngineState {
  stage: StageDefinition;
  run: StageRun;
  lastResult?: "correct" | "incorrect" | "timeout" | "completed";
}

export function createLocalRun(stage: StageDefinition, now = new Date()): EngineState {
  if (stage.puzzles.length === 0) throw new Error(`Stage ${stage.id} has no puzzles.`);
  const deadline = new Date(now.getTime() + stage.timeLimitSeconds * 1000);
  const firstPuzzle = stage.puzzles[0];

  return {
    stage,
    run: {
      runId: crypto.randomUUID(),
      stageId: stage.id,
      status: "active",
      currentPuzzleIndex: 0,
      livesRemaining: stage.maxLives,
      startedAt: now.toISOString(),
      deadlineAt: deadline.toISOString(),
      ...(stage.timerScope === "puzzle" && firstPuzzle.timeLimitSeconds
        ? { puzzleDeadlineAt: new Date(now.getTime() + firstPuzzle.timeLimitSeconds * 1000).toISOString() }
        : {}),
    },
  };
}

export function secondsRemaining(state: EngineState, now = new Date()): number {
  const deadline =
    state.stage.timerScope === "puzzle" && state.run.puzzleDeadlineAt
      ? state.run.puzzleDeadlineAt
      : state.run.deadlineAt;
  return Math.max(0, Math.ceil((new Date(deadline).getTime() - now.getTime()) / 1000));
}

export function applyEvent(state: EngineState, event: EngineEvent): EngineState {
  if (state.run.status !== "active") return state;

  if (event.type === "ABANDON") {
    return { ...state, run: { ...state.run, status: "failed" }, lastResult: "incorrect" };
  }

  if (event.type === "TICK") {
    if (secondsRemaining(state, event.now) > 0) return state;
    return { ...state, run: { ...state.run, status: "expired" }, lastResult: "timeout" };
  }

  if (!event.correct) {
    if (state.stage.failOnWrongAnswer || state.run.livesRemaining <= 1) {
      return {
        ...state,
        run: {
          ...state.run,
          status: "failed",
          livesRemaining: Math.max(0, state.run.livesRemaining - 1),
        },
        lastResult: "incorrect",
      };
    }
    return {
      ...state,
      run: { ...state.run, livesRemaining: state.run.livesRemaining - 1 },
      lastResult: "incorrect",
    };
  }

  const nextIndex = state.run.currentPuzzleIndex + 1;
  if (nextIndex >= state.stage.puzzles.length) {
    return { ...state, run: { ...state.run, status: "completed" }, lastResult: "completed" };
  }

  const nextPuzzle = state.stage.puzzles[nextIndex];
  return {
    ...state,
    run: {
      ...state.run,
      currentPuzzleIndex: nextIndex,
      ...(state.stage.timerScope === "puzzle" && nextPuzzle.timeLimitSeconds
        ? { puzzleDeadlineAt: new Date(event.now.getTime() + nextPuzzle.timeLimitSeconds * 1000).toISOString() }
        : { puzzleDeadlineAt: undefined }),
    },
    lastResult: "correct",
  };
}

// Answers are deliberately not evaluated in the browser.
// The backend returns the authoritative correctness result.
export type AnswerSubmitter = (
  runId: string,
  answer: AnswerPayload,
) => Promise<SubmitAnswerResponse>;
