
from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field


class FundingSchemeCreate(BaseModel):
    scheme_name: str = Field(
        min_length=3,
        max_length=255
    )

    government_department: str | None = Field(
        default=None,
        max_length=255
    )

    description: str = Field(
        min_length=10
    )

    eligible_domains: str | None = None

    maximum_funding_amount: int | None = Field(
        default=None,
        gt=0
    )

    eligibility_requirements: str | None = None

    application_deadline: date | None = None

    is_active: bool = True


class FundingSchemeResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    scheme_name: str
    government_department: str | None
    description: str
    eligible_domains: str | None
    maximum_funding_amount: int | None
    eligibility_requirements: str | None
    application_deadline: date | None
    is_active: bool
    created_at: datetime
