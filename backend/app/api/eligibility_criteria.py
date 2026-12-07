
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from backend.app.core.dependencies import get_db, require_role
from backend.app.models.eligibility_criteria import EligibilityCriteria
from backend.app.models.funding_scheme import FundingScheme
from backend.app.models.user import User
from backend.app.schemas.eligibility_criteria import (
    EligibilityCriteriaCreate,
    EligibilityCriteriaResponse,
)

router = APIRouter(
    prefix="/eligibility-criteria",
    tags=["Eligibility Criteria"],
)


# Lecturer: Add eligibility criteria to a funding scheme
@router.post(
    "/",
    response_model=EligibilityCriteriaResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_eligibility_criteria(
    criteria_data: EligibilityCriteriaCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("lecturer")),
):
    scheme = db.query(FundingScheme).filter(
        FundingScheme.id == criteria_data.scheme_id
    ).first()

    if scheme is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Funding scheme not found",
        )

    new_criteria = EligibilityCriteria(
        scheme_id=criteria_data.scheme_id,
        criterion_name=criteria_data.criterion_name,
        description=criteria_data.description,
        criterion_type=criteria_data.criterion_type,
        is_mandatory=criteria_data.is_mandatory,
        expected_value=criteria_data.expected_value,
    )

    db.add(new_criteria)
    db.commit()
    db.refresh(new_criteria)

    return new_criteria


# Student: View all criteria for a funding scheme
@router.get(
    "/scheme/{scheme_id}",
    response_model=list[EligibilityCriteriaResponse],
)
def get_scheme_criteria(
    scheme_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("student")),
):
    scheme = db.query(FundingScheme).filter(
        FundingScheme.id == scheme_id,
        FundingScheme.is_active.is_(True),
    ).first()

    if scheme is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Active funding scheme not found",
        )

    criteria = db.query(EligibilityCriteria).filter(
        EligibilityCriteria.scheme_id == scheme_id
    ).order_by(EligibilityCriteria.id.asc()).all()

    return criteria
