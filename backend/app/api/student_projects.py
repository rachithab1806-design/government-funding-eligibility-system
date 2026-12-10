
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from backend.app.core.dependencies import (
    get_db,
    require_role,
)

from backend.app.models.student_project import StudentProject
from backend.app.models.user import User

from backend.app.schemas.student_project import (
    StudentProjectCreate,
    StudentProjectResponse,
)


router = APIRouter(
    prefix="/student-projects",
    tags=["Student Projects"],
)


# Submit a new student project
@router.post(
    "/submit",
    response_model=StudentProjectResponse,
    status_code=status.HTTP_201_CREATED,
)
def submit_student_project(
    project_data: StudentProjectCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("student")),
):

    new_project = StudentProject(
        student_id=current_user.id,

        project_title=project_data.project_title,
        problem_statement=project_data.problem_statement,
        project_description=project_data.project_description,

        domain=project_data.domain,
        technologies=project_data.technologies,

        # Additional project information
        proposed_solution=project_data.proposed_solution,
        innovation=project_data.innovation,
        expected_outcome=project_data.expected_outcome,
        academic_year=project_data.academic_year,
        project_type=project_data.project_type,
        team_members=project_data.team_members,

        # Project guide information
        guide_name=project_data.guide_name,
        guide_email=project_data.guide_email,
        guide_department=project_data.guide_department,
    )

    db.add(new_project)
    db.commit()
    db.refresh(new_project)

    return new_project


# View all projects submitted by the logged-in student
@router.get(
    "/my-projects",
    response_model=list[StudentProjectResponse],
)
def get_my_projects(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("student")),
):

    projects = db.query(StudentProject).filter(
        StudentProject.student_id == current_user.id
    ).order_by(StudentProject.submitted_at.desc()).all()

    return projects


# View a particular project belonging to the logged-in student
@router.get(
    "/{project_id}",
    response_model=StudentProjectResponse,
)
def get_project_details(
    project_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("student")),
):

    project = db.query(StudentProject).filter(
        StudentProject.id == project_id,
        StudentProject.student_id == current_user.id
    ).first()

    if project is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )

    return project
