from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers.game import router as game_router

app = FastAPI(title="The Last Mind API", version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(game_router)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok", "service": "the-last-mind-api"}
