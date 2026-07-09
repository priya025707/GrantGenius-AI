from pydantic import BaseModel

class SearchRequest(BaseModel):
    domain: str
    stage: str
    location: str
    funding: str