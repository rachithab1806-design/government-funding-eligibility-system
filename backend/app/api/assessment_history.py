
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from backend.app.core.dependencies import get_db, require_role
from backend.app.models.eligibility_assessment import EligibilityAssessment
from backend.app.models.user import User


router = APIRouter(
    prefix="/assessment-history",
    tags=["Assessment History"],
)


# Student: View all previous assessment records
@router.get("/")
def get_assessment_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("student")),
):
    assessments = db.query(EligibilityAssessment).filter(
        EligibilityAssessment.student_id == current_user.id
    ).order_by(
        EligibilityAssessment.assessed_at.desc()
    ).all()

    return assessments


# Student: View a particular assessment record
@router.get("/{assessment_id}")
def get_assessment_details(
    assessment_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("student")),
):
    assessment = db.query(EligibilityAssessment).filter(
        EligibilityAssessment.id == assessment_id,
        EligibilityAssessment.student_id == current_user.id,
    ).first()

    if assessment is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Assessment record not found",
        )

    return assessment
