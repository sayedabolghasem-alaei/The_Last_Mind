from fastapi import APIRouter, HTTPException
from app.schemas.game import SubmitAnswerRequest
from app.services.game_service import world_snapshot, start_stage, submit_answer

router = APIRouter(prefix="/game", tags=["game"])


@router.get("/world")
def get_world():
    return world_snapshot()


@router.post("/stages/{stage_id}/start")
def start(stage_id: str):
    try:
        return start_stage(stage_id)
    except PermissionError as exc:
        raise HTTPException(status_code=403, detail=str(exc)) from exc
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    except RuntimeError as exc:
        raise HTTPException(status_code=501, detail=str(exc)) from exc


@router.post("/runs/{run_id}/answer")
def answer(run_id: str, body: SubmitAnswerRequest):
    try:
        return submit_answer(run_id, body.answer.model_dump())
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    except RuntimeError as exc:
        raise HTTPException(status_code=501, detail=str(exc)) from exc
