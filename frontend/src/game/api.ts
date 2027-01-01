import type {
  AnswerPayload,
  StartStageResponse,
  SubmitAnswerResponse,
  WorldSnapshot,
} from "../../../shared/game";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `API request failed (${response.status})`);
  }
  return response.json() as Promise<T>;
}

export const gameApi = {
  getWorld: () => request<WorldSnapshot>("/game/world"),
  startStage: (stageId: string) =>
    request<StartStageResponse>(`/game/stages/${encodeURIComponent(stageId)}/start`, {
      method: "POST",
    }),
  submitAnswer: (runId: string, answer: AnswerPayload) =>
    request<SubmitAnswerResponse>(`/game/runs/${encodeURIComponent(runId)}/answer`, {
      method: "POST",
      body: JSON.stringify({ answer }),
    }),
};
