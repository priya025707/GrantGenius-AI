from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional

from app.services.orchestrate_service import call_orchestrate

router = APIRouter()


class StartupProfile(BaseModel):
    startup_name: Optional[str] = ""
    domain: Optional[str] = ""
    stage: Optional[str] = ""
    location: Optional[str] = ""
    funding: Optional[str] = ""


class CopilotRequest(BaseModel):
    message: str
    startup_profile: StartupProfile


@router.post("/copilot")
def ai_copilot(request: CopilotRequest):

    prompt = f"""
You are GrantGenius AI Startup Advisor.

Startup Profile

Startup Name:
{request.startup_profile.startup_name}

Domain:
{request.startup_profile.domain}

Stage:
{request.startup_profile.stage}

Location:
{request.startup_profile.location}

Funding Required:
{request.startup_profile.funding}

IMPORTANT

The startup profile above is COMPLETE.

Never ask again for:
- Startup name
- Domain
- Stage
- Funding
- Location

Use those values while answering.

If information such as the problem statement or target users is missing,
make reasonable assumptions.

User Request:
{request.message}

Answer directly.

Use Markdown.

Keep the response under 250 words.
"""

    response = call_orchestrate([
        {
            "role": "user",
            "content": [
                {
                    "response_type": "text",
                    "text": prompt,
                }
            ],
        }
    ])

    answer = response["choices"][0]["message"]["content"]

    return {
        "response": answer
    }