
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from backend.app.core.dependencies import get_db, require_role
from backend.app.models.student_project import StudentProject
from backend.app.models.user import User


router = APIRouter(
    prefix="/lecturer/projects",
    tags=["Lecturer Project Review"],
)


# Request schema for lecturer remarks
class LecturerRemarksUpdate(BaseModel):
    lecturer_remarks: str = Field(
        ...,
        min_length=1,
        description="Feedback provided by the lecturer",
    )


# Lecturer: View all student projects
@router.get("/")
def get_all_student_projects(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("lecturer")),
):
    projects = db.query(StudentProject).order_by(
        StudentProject.submitted_at.desc()
    ).all()

    return projects


# Lecturer: View details of a particular project
@router.get("/{project_id}")
def get_student_project_details(
    project_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("lecturer")),
):
    project = db.query(StudentProject).filter(
        StudentProject.id == project_id
    ).first()

    if project is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )

    return project


# Lecturer: Update a student's project status
@router.patch("/{project_id}/status")
def update_project_status(
    project_id: int,
    new_status: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("lecturer")),
):
    allowed_statuses = [
        "under_review",
        "approved",
        "rejected",
    ]

    if new_status not in allowed_statuses:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid status. Choose under_review, approved, or rejected.",
        )

    project = db.query(StudentProject).filter(
        StudentProject.id == project_id
    ).first()

    if project is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )

    project.status = new_status

    db.commit()
    db.refresh(project)

    return {
        "message": "Project status updated successfully",
        "project_id": project.id,
        "project_title": project.project_title,
        "status": project.status,
    }


# Lecturer: Add or update remarks for a project
@router.patch("/{project_id}/remarks")
def update_project_remarks(
    project_id: int,
    remarks_data: LecturerRemarksUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("lecturer")),
):
    project = db.query(StudentProject).filter(
        StudentProject.id == project_id
    ).first()

    if project is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )

    project.lecturer_remarks = remarks_data.lecturer_remarks.strip()

    db.commit()
    db.refresh(project)

    return {
        "message": "Lecturer remarks saved successfully",
        "project_id": project.id,
        "lecturer_remarks": project.lecturer_remarks,
    }
