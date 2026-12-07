
from pydantic import BaseModel, ConfigDict, Field


class EligibilityCriteriaCreate(BaseModel):
    scheme_id: int = Field(gt=0)
    criterion_name: str = Field(min_length=3, max_length=255)
    description: str | None = None
    criterion_type: str = Field(min_length=3, max_length=100)
    is_mandatory: bool = True
    expected_value: str | None = Field(default=None, max_length=255)


class EligibilityCriteriaResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    scheme_id: int
    criterion_name: str
    description: str | None
    criterion_type: str
    is_mandatory: bool
    expected_value: str | None
