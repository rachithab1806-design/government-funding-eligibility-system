
def normalize_text(value):
    """Convert text into a consistent lowercase format."""
    if not value:
        return ""
    return value.strip().lower()


def check_criterion(project, criterion):
    """
    Compare a student project against one eligibility criterion.
    Returns True if the criterion is matched, otherwise False.
    """

    criterion_type = normalize_text(criterion.criterion_type)
    expected_value = normalize_text(criterion.expected_value)

    if not expected_value:
        return False

    # Check project domain
    if criterion_type == "domain":
        project_domain = normalize_text(project.domain)

        expected_domains = [
            item.strip()
            for item in expected_value.split(",")
        ]

        return project_domain in expected_domains

    # Check project technologies
    if criterion_type in ["technology", "technologies"]:
        project_technologies = normalize_text(project.technologies)

        expected_technologies = [
            item.strip()
            for item in expected_value.split(",")
        ]

        return any(
            technology in project_technologies
            for technology in expected_technologies
        )

    # Check keywords in project information
    project_information = " ".join([
        normalize_text(project.project_title),
        normalize_text(project.problem_statement),
        normalize_text(project.project_description),
        normalize_text(project.domain),
        normalize_text(project.technologies),
    ])

    expected_keywords = [
        item.strip()
        for item in expected_value.split(",")
    ]

    return any(
        keyword in project_information
        for keyword in expected_keywords
    )


def assess_scheme_eligibility(project, scheme, criteria):
    """
    Calculate the matching percentage between a project
    and a funding scheme.
    """

    if not criteria:
        return {
            "scheme_id": scheme.id,
            "scheme_name": scheme.scheme_name,
            "matching_percentage": 0.0,
            "is_eligible": False,
            "matched_criteria": [],
            "unmatched_criteria": [],
            "message": "No eligibility criteria are available."
        }

    matched_criteria = []
    unmatched_criteria = []

    for criterion in criteria:

        is_matched = check_criterion(project, criterion)

        criterion_result = {
            "criterion_id": criterion.id,
            "criterion_name": criterion.criterion_name,
            "is_mandatory": criterion.is_mandatory,
            "matched": is_matched
        }

        if is_matched:
            matched_criteria.append(criterion_result)
        else:
            unmatched_criteria.append(criterion_result)

    total_criteria = len(criteria)
    matched_count = len(matched_criteria)

    matching_percentage = round(
        (matched_count / total_criteria) * 100,
        2
    )

    # Every mandatory criterion must be satisfied
    mandatory_criteria_met = all(
        item["matched"]
        for item in matched_criteria
        if item["is_mandatory"]
    ) and not any(
        not item["matched"] and item["is_mandatory"]
        for item in unmatched_criteria
    )

    return {
        "scheme_id": scheme.id,
        "scheme_name": scheme.scheme_name,
        "matching_percentage": matching_percentage,
        "is_eligible": mandatory_criteria_met,
        "matched_criteria": matched_criteria,
        "unmatched_criteria": unmatched_criteria,
        "message": (
            "All mandatory criteria are satisfied."
            if mandatory_criteria_met
            else "One or more mandatory criteria are not satisfied."
        )
    }
