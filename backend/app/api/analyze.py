from fastapi import APIRouter
from pydantic import BaseModel

from app.services.llm_service import analyze_startup

router = APIRouter()


class StartupAnalysisRequest(BaseModel):
    description: str


@router.post("/analyze")
def analyze(request: StartupAnalysisRequest):

    result = analyze_startup(request.description)

    return result