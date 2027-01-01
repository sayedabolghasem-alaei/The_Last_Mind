from datetime import datetime, timedelta, timezone
from uuid import uuid4

# Temporary in-memory catalog. Saeed's authored content will replace this adapter.
# Do not put correct answers in frontend assets or send them to the client.
REGIONS = [
    {
        "id": "region-1",
        "title": "منطقه نخست",
        "description": "نخستین سرزمین قابل دسترس",
        "order": 1,
        "stages": [
            {"id": f"region-1-stage-{i}", "regionId": "region-1",
             "title": f"مرحله {i}", "kind": "boss" if i == 6 else "normal",
             "order": i}
            for i in range(1, 7)
        ],
    },
    *[
        {
            "id": f"region-{region_no}",
            "title": f"سرزمین {region_no}",
            "description": "این منطقه پس از تکمیل منطقه پیشین باز می‌شود.",
            "order": region_no,
            "stages": [
                {"id": f"region-{region_no}-stage-{i}", "regionId": f"region-{region_no}",
                 "title": f"مرحله {i}", "kind": "boss" if i == 6 else "normal",
                 "order": i}
                for i in range(1, 7)
            ],
        }
        for region_no in (2, 3)
    ],
]

# In-memory only for the first integration pass. Persistence will be added later.
RUNS: dict[str, dict] = {}
PROGRESS: dict[str, dict] = {}


def world_snapshot() -> dict:
    progress = []
    for index, region in enumerate(REGIONS):
        unlocked = index == 0 or PROGRESS.get(REGIONS[index - 1]["id"], {}).get("completed", False)
        stage_progress = []
        previous_done = True
        for stage in region["stages"]:
            done = PROGRESS.get(stage["id"], {}).get("completed", False)
            stage_progress.append({
                "stageId": stage["id"],
                "completed": done,
                "bestScore": PROGRESS.get(stage["id"], {}).get("bestScore", 0),
                "attempts": PROGRESS.get(stage["id"], {}).get("attempts", 0),
                "unlocked": unlocked and previous_done,
            })
            previous_done = done
        progress.append({
            "regionId": region["id"],
            "unlocked": unlocked,
            "completed": all(item["completed"] for item in stage_progress),
            "stages": stage_progress,
        })
    return {
        "regions": REGIONS,
        "progress": progress,
        "currentRegionId": REGIONS[0]["id"],
        "currentStageId": REGIONS[0]["stages"][0]["id"],
    }


def start_stage(stage_id: str) -> dict:
    stage = next((s for r in REGIONS for s in r["stages"] if s["id"] == stage_id), None)
    if stage is None:
        raise ValueError("مرحله پیدا نشد.")
    snapshot = world_snapshot()
    region_state = next(p for p in snapshot["progress"] if p["regionId"] == stage["regionId"])
    stage_state = next(p for p in region_state["stages"] if p["stageId"] == stage_id)
    if not region_state["unlocked"] or not stage_state["unlocked"]:
        raise PermissionError("این مرحله هنوز باز نشده است.")

    # Puzzle list is intentionally empty until content is supplied by the content owner.
    # This prevents inventing puzzle text or answers.
    raise RuntimeError("محتوای معماهای این مرحله هنوز به کاتالوگ بازی متصل نشده است.")


def submit_answer(run_id: str, answer: dict) -> dict:
    run = RUNS.get(run_id)
    if run is None:
        raise ValueError("اجرای بازی پیدا نشد.")
    raise RuntimeError("اعتبارسنجی پاسخ پس از اتصال محتوای معما فعال می‌شود.")
