from datetime import datetime
from pydantic import BaseModel, Field
from typing import Optional


class Task(BaseModel):
    title: str
    des: str
    is_complete: Optional[bool] = False
    created_at: datetime = Field(
        default_factory=datetime.now
    )


def tranformTask(task):
    task["_id"] = str(task["_id"])
    return task