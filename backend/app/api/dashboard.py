
from fastapi import APIRouter, Depends

from backend.app.core.dependencies import require_role
from backend.app.models.user import User

router = APIRouter(tags=["Dashboards"])


@router.get("/student/dashboard")
def student_dashboard(
    current_user: User = Depends(require_role("student"))
):
    return {
        "message": "Welcome to Student Dashboard",
        "user_id": current_user.id,
        "name": current_user.full_name,
        "role": current_user.role,
    }


@router.get("/lecturer/dashboard")
def lecturer_dashboard(
    current_user: User = Depends(require_role("lecturer"))
):
    return {
        "message": "Welcome to Lecturer Dashboard",
        "user_id": current_user.id,
        "name": current_user.full_name,
        "role": current_user.role,
    }
