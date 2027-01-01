
from typing import Literal
from pydantic import BaseModel, Field


class TextAnswer(BaseModel):
    type: Literal["text"]
    value: str


class NumericAnswer(BaseModel):
    type: Literal["numeric"]
    value: int | float


class ChoiceAnswer(BaseModel):
    type: Literal["choice"]
    optionIds: list[str]


class MatchingPair(BaseModel):
    leftId: str
    rightId: str


class MatchingAnswer(BaseModel):
    type: Literal["matching"]
    pairs: list[MatchingPair]


class OrderingAnswer(BaseModel):
    type: Literal["ordering"]
    itemIds: list[str]


AnswerPayload = (
    TextAnswer
    | NumericAnswer
    | ChoiceAnswer
    | MatchingAnswer
    | OrderingAnswer
)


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
