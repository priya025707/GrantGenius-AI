from app.services.llm_service import generate_eligibility_recommendation


def check_eligibility(request):

    # ---------------- Domain Match ----------------

    if (
        request.domain.lower() in request.grant_category.lower()
        or request.grant_category.lower() in request.domain.lower()
    ):
        domain_score = 100
    else:
        domain_score = 80

    # ---------------- Stage Match ----------------

    stage_scores = {
        "idea": 70,
        "prototype": 80,
        "mvp": 90,
        "early revenue": 95,
        "growth": 100,
    }

    stage_score = stage_scores.get(
        request.stage.lower().strip(),
        70
    )

    # ---------------- Funding Match ----------------

    grant_amount_str = "".join(filter(str.isdigit, request.grant_amount))
    requested_amount_str = "".join(filter(str.isdigit, request.funding))

    grant_amount = int(grant_amount_str) if grant_amount_str else 0
    requested_amount = int(requested_amount_str) if requested_amount_str else 0

    difference = abs(grant_amount - requested_amount)

    if difference <= 500000:
        funding_score = 100
    elif difference <= 1000000:
        funding_score = 95
    elif difference <= 2000000:
        funding_score = 90
    else:
        funding_score = 80

    # ---------------- Location Match ----------------

    location_score = 90 if request.location.strip() else 70

    # ---------------- Overall ----------------

    overall_score = round(
        (
            domain_score
            + stage_score
            + funding_score
            + location_score
        ) / 4
    )

    recommendation = generate_eligibility_recommendation(
        domain=request.domain,
        stage=request.stage,
        location=request.location,
        funding=request.funding,
        grant_category=request.grant_category,
        overall_score=overall_score,
    )

    return {
        "overall_score": overall_score,
        "domain_score": domain_score,
        "stage_score": stage_score,
        "funding_score": funding_score,
        "location_score": location_score,
        "recommendation": recommendation,
    }