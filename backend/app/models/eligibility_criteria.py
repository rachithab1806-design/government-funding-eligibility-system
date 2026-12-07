
from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Boolean,
    ForeignKey,
)

from backend.app.db.database import Base


class EligibilityCriteria(Base):
    __tablename__ = "eligibility_criteria"

    id = Column(Integer, primary_key=True, index=True)

    scheme_id = Column(
        Integer,
        ForeignKey("funding_schemes.id"),
        nullable=False,
    )

    criterion_name = Column(String(255), nullable=False)

    description = Column(Text, nullable=True)

    criterion_type = Column(String(100), nullable=False)

    is_mandatory = Column(Boolean, default=True, nullable=False)

    expected_value = Column(String(255), nullable=True)

    def __repr__(self):
        return (
            f"<EligibilityCriteria(id={self.id}, "
            f"name={self.criterion_name})>"
        )
