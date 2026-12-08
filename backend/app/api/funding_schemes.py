
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from backend.app.core.dependencies import (
    get_db,
    require_role,
)

from backend.app.models.funding_scheme import FundingScheme
from backend.app.models.user import User

from backend.app.schemas.funding_scheme import (
    FundingSchemeCreate,
    FundingSchemeResponse,
)


router = APIRouter(
    prefix="/funding-schemes",
    tags=["Funding Schemes"],
)


# Add a new funding scheme (lecturer only)
@router.post(
    "/",
    response_model=FundingSchemeResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_funding_scheme(
    scheme_data: FundingSchemeCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("lecturer")),
):

    new_scheme = FundingScheme(
        scheme_name=scheme_data.scheme_name,
        government_department=scheme_data.government_department,
        description=scheme_data.description,
        eligible_domains=scheme_data.eligible_domains,
        maximum_funding_amount=scheme_data.maximum_funding_amount,
        eligibility_requirements=scheme_data.eligibility_requirements,
        application_deadline=scheme_data.application_deadline,
        is_active=scheme_data.is_active,
    )

    db.add(new_scheme)
    db.commit()
    db.refresh(new_scheme)

    return new_scheme


# View all active funding schemes
@router.get(
    "/",
    response_model=list[FundingSchemeResponse],
)
def get_funding_schemes(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("student")),
):

    schemes = db.query(FundingScheme).filter(
        FundingScheme.is_active == True
    ).order_by(FundingScheme.created_at.desc()).all()

    return schemes


# View details of one funding scheme
@router.get(
    "/{scheme_id}",
    response_model=FundingSchemeResponse,
)
def get_funding_scheme_details(
    scheme_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("student")),
):

    scheme = db.query(FundingScheme).filter(
        FundingScheme.id == scheme_id,
        FundingScheme.is_active == True
    ).first()

    if scheme is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Funding scheme not found",
        )

    return scheme
