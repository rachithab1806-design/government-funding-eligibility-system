
from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Date,
    Boolean,
    DateTime,
    func,
)

from backend.app.db.database import Base


class FundingScheme(Base):
    __tablename__ = "funding_schemes"

    id = Column(Integer, primary_key=True, index=True)

    scheme_name = Column(String(255), nullable=False)

    government_department = Column(String(255), nullable=True)

    description = Column(Text, nullable=False)

    eligible_domains = Column(Text, nullable=True)

    maximum_funding_amount = Column(Integer, nullable=True)

    eligibility_requirements = Column(Text, nullable=True)

    application_deadline = Column(Date, nullable=True)

    is_active = Column(Boolean, default=True, nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )

    def __repr__(self):
        return (
            f"<FundingScheme(id={self.id}, "
            f"name={self.scheme_name})>"
        )
