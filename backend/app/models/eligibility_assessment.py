
from sqlalchemy import (
    Column,
    Integer,
    Float,
    Boolean,
    DateTime,
    ForeignKey,
    JSON,
    func,
)

from backend.app.db.database import Base


class EligibilityAssessment(Base):
    __tablename__ = "eligibility_assessments"

    id = Column(Integer, primary_key=True, index=True)

    student_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False,
    )

    project_id = Column(
        Integer,
        ForeignKey("student_projects.id"),
        nullable=False,
    )

    total_schemes_assessed = Column(
        Integer,
        nullable=False,
        default=0,
    )

    results = Column(
        JSON,
        nullable=False,
    )

    assessed_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )

    def __repr__(self):
        return (
            f"<EligibilityAssessment(id={self.id}, "
            f"project_id={self.project_id})>"
        )
