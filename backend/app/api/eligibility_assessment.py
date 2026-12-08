
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from backend.app.core.dependencies import get_db, require_role
from backend.app.models.student_project import StudentProject
from backend.app.models.funding_scheme import FundingScheme
from backend.app.models.eligibility_criteria import EligibilityCriteria
from backend.app.models.eligibility_assessment import EligibilityAssessment
from backend.app.models.user import User
from backend.app.services.eligibility_service import assess_scheme_eligibility


router = APIRouter(
    prefix="/eligibility-assessment",
    tags=["Eligibility Assessment"],
)


@router.post("/project/{project_id}")
def assess_student_project(
    project_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("student")),
):
    # 1. Retrieve the student's own project
    project = db.query(StudentProject).filter(
        StudentProject.id == project_id,
        StudentProject.student_id == current_user.id
    ).first()

    if project is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )

    # 2. Retrieve active funding schemes
    schemes = db.query(FundingScheme).filter(
        FundingScheme.is_active.is_(True)
    ).all()

    # 3. Assess project against each scheme
    results = []

    for scheme in schemes:
        criteria = db.query(EligibilityCriteria).filter(
            EligibilityCriteria.scheme_id == scheme.id
        ).all()

        assessment_result = assess_scheme_eligibility(
            project,
            scheme,
            criteria,
        )

        results.append(assessment_result)

    # 4. Sort by matching percentage
    results.sort(
        key=lambda item: item["matching_percentage"],
        reverse=True,
    )

    # 5. Save assessment results in PostgreSQL
    new_assessment = EligibilityAssessment(
        student_id=current_user.id,
        project_id=project.id,
        total_schemes_assessed=len(results),
        results=results,
    )

    db.add(new_assessment)
    db.commit()
    db.refresh(new_assessment)

    # 6. Return saved assessment
    return {
        "assessment_id": new_assessment.id,
        "project_id": project.id,
        "project_title": project.project_title,
        "total_schemes_assessed": new_assessment.total_schemes_assessed,
        "assessed_at": new_assessment.assessed_at,
        "results": new_assessment.results,
    }
