from fastapi import APIRouter
from pydantic import BaseModel

from app.services.eligibility_service import check_eligibility

router = APIRouter()


class EligibilityRequest(BaseModel):
    domain: str
    stage: str
    location: str
    funding: str
    grant_category: str
    grant_amount: str


@router.post("/eligibility")
def eligibility(request: EligibilityRequest):
    return check_eligibility(request)