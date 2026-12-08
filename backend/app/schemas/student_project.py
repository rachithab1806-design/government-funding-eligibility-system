
from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class StudentProjectCreate(BaseModel):
    project_title: str = Field(
        min_length=3,
        max_length=255
    )

    problem_statement: str = Field(
        min_length=10
    )

    project_description: str | None = None

    domain: str | None = Field(
        default=None,
        max_length=100
    )

    technologies: str | None = None


class StudentProjectResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    student_id: int
    project_title: str
    problem_statement: str
    project_description: str | None
    domain: str | None
    technologies: str | None
    status: str
    submitted_at: datetime
