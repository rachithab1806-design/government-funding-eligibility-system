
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

    # Additional project information
    proposed_solution: str | None = None
    innovation: str | None = None
    expected_outcome: str | None = None
    academic_year: str | None = None
    project_type: str | None = None

    team_members: int | None = Field(
        default=None,
        ge=1
    )

    # Project guide information
    guide_name: str | None = None
    guide_email: str | None = None
    guide_department: str | None = None


class StudentProjectResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    student_id: int
    project_title: str
    problem_statement: str
    project_description: str | None
    domain: str | None
    technologies: str | None

    # Additional project information
    proposed_solution: str | None
    innovation: str | None
    expected_outcome: str | None
    academic_year: str | None
    project_type: str | None
    team_members: int | None

    # Project guide information
    guide_name: str | None
    guide_email: str | None
    guide_department: str | None

    # Project review information
    status: str
    lecturer_remarks: str | None = None

    submitted_at: datetime
