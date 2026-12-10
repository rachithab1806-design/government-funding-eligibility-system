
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

    # Additional project information
    proposed_solution = Column(Text, nullable=True)

    innovation = Column(Text, nullable=True)

    expected_outcome = Column(Text, nullable=True)

    academic_year = Column(String(20), nullable=True)

    project_type = Column(String(100), nullable=True)

    team_members = Column(Integer, nullable=True)

    # Project guide information
    guide_name = Column(String(255), nullable=True)

    guide_email = Column(String(255), nullable=True)

    guide_department = Column(String(150), nullable=True)

    # Project review information
    status = Column(
        String(30),
        nullable=False,
        default="submitted",
    )

    lecturer_remarks = Column(
        Text,
        nullable=True,
    )

    submitted_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )

    def __repr__(self):
        return (
            f"&lt;StudentProject(id={self.id}, "
            f"title={self.project_title})&gt;"
        )
