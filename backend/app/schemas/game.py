from typing import Literal
from pydantic import BaseModel, Field


class AnswerPayload(BaseModel):
    type: Literal["text", "numeric", "choice", "matching", "ordering"]
    value: str | float | int | list[str] | list[dict[str, str]]


class StartStageResponse(BaseModel):
    run: dict
    puzzle: dict


class SubmitAnswerRequest(BaseModel):
    answer: AnswerPayload


class SubmitAnswerResponse(BaseModel):
    correct: bool
    explanation: str | None = None
    run: dict
    nextPuzzle: dict | None = None
    stageCompleted: bool
    score: int = Field(ge=0)
