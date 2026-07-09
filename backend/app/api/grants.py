from fastapi import APIRouter
from pydantic import BaseModel

from app.services.grant_service import (
    load_grants,
    search_grants,
)

router = APIRouter()


class SearchRequest(BaseModel):
    domain: str
    stage: str
    location: str
    funding: str


@router.get("/grants")
def get_grants():
    return load_grants()


@router.post("/search")
def search(request: SearchRequest):
    return search_grants(request.domain)