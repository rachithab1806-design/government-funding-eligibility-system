
from sqlalchemy import (
    Column,
    DateTime,
    ForeignKey,
    Integer,
    String,
    Text,
    func,
)

from backend.app.db.database import Base


class StudentProject(Base):
    __tablename__ = "student_projects"

    id = Column(Integer, primary_key=True, index=True)

    student_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False,
    )

    project_title = Column(String(255), nullable=False)

    problem_statement = Column(Text, nullable=False)

    project_description = Column(Text, nullable=True)

    domain = Column(String(100), nullable=True)

    technologies = Column(Text, nullable=True)

    status = Column(
        String(30),
        nullable=False,
        default="submitted",
    )

    submitted_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )

    def __repr__(self):
        return (
            f"<StudentProject(id={self.id}, "
            f"title={self.project_title})>"
        )
