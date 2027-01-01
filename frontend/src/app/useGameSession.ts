import { useCallback, useEffect, useState } from "react";
import type {
  AnswerPayload,
  PuzzleDefinition,
  StageRun,
  WorldSnapshot,
} from "../../../shared/game";
import { gameApi } from "../game/api";

interface GameSessionState {
  world: WorldSnapshot | null;
  run: StageRun | null;
  puzzle: PuzzleDefinition | null;
  secondsRemaining: number;
  loading: boolean;
  error: string | null;
}

export function useGameSession() {
  const [state, setState] = useState<GameSessionState>({
    world: null,
    run: null,
    puzzle: null,
    secondsRemaining: 0,
    loading: true,
    error: null,
  });

  const refreshWorld = useCallback(async () => {
    try {
      const world = await gameApi.getWorld();
      setState((current) => ({ ...current, world, loading: false, error: null }));
    } catch (error) {
      setState((current) => ({
        ...current,
        loading: false,
        error: error instanceof Error ? error.message : "خطا در دریافت اطلاعات بازی",
      }));
    }
  }, []);

  useEffect(() => {
    void refreshWorld();
  }, [refreshWorld]);

  useEffect(() => {
    if (!state.run || state.run.status !== "active") return;
    const timer = window.setInterval(() => {
      const deadline = state.run?.puzzleDeadlineAt ?? state.run?.deadlineAt;
      if (!deadline) return;
      const remaining = Math.max(0, Math.ceil((new Date(deadline).getTime() - Date.now()) / 1000));
      setState((current) => ({ ...current, secondsRemaining: remaining }));
      if (remaining === 0) {
        setState((current) => ({
          ...current,
          run: current.run ? { ...current.run, status: "expired" } : null,
          error: "زمان این مرحله به پایان رسید. مرحله را از ابتدا شروع کن.",
        }));
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [state.run]);

  const startStage = useCallback(async (stageId: string) => {
    setState((current) => ({ ...current, loading: true, error: null }));
    try {
      const result = await gameApi.startStage(stageId);
      const deadline = result.run.puzzleDeadlineAt ?? result.run.deadlineAt;
      setState((current) => ({
        ...current,
        run: result.run,
        puzzle: result.puzzle,
        secondsRemaining: Math.max(0, Math.ceil((new Date(deadline).getTime() - Date.now()) / 1000)),
        loading: false,
      }));
    } catch (error) {
      setState((current) => ({
        ...current,
        loading: false,
        error: error instanceof Error ? error.message : "شروع مرحله ناموفق بود",
      }));
    }
  }, []);

  const submitAnswer = useCallback(async (answer: AnswerPayload) => {
    if (!state.run) throw new Error("No active stage run.");
    const result = await gameApi.submitAnswer(state.run.runId, answer);
    setState((current) => ({
      ...current,
      run: result.run,
      puzzle: result.nextPuzzle ?? null,
      error: result.run.status === "failed" || result.run.status === "expired"
        ? "مرحله ناموفق بود؛ برای ادامه باید آن را از ابتدا شروع کنی."
        : null,
    }));
    if (result.stageCompleted) await refreshWorld();
    return result;
  }, [refreshWorld, state.run]);

  return { ...state, refreshWorld, startStage, submitAnswer };
}
