from fastapi import APIRouter
from pydantic import BaseModel

from app.services.orchestrate_service import generate_proposal_with_orchestrate

router = APIRouter()


class ProposalRequest(BaseModel):
    startup_name: str
    domain: str
    stage: str
    location: str
    funding: str
    problem: str
    solution: str
    target_users: str
    grant_title: str


@router.post("/proposal")
def proposal(request: ProposalRequest):

    print("========== PROPOSAL API ==========")

    prompt = f"""
Startup Name: {request.startup_name}

Domain: {request.domain}

Stage: {request.stage}

Location: {request.location}

Funding Required: {request.funding}

Problem:
{request.problem}

Solution:
{request.solution}

Target Users:
{request.target_users}

Grant:
{request.grant_title}

Generate a professional grant proposal in Markdown.

Use exactly these headings:

# Executive Summary

# Problem Statement

# Proposed Solution

# Innovation

# Target Market

# Expected Impact

# Budget Allocation

# Implementation Timeline

# Conclusion

Return only the proposal.
"""

    print("Calling IBM Orchestrate...")

    response = generate_proposal_with_orchestrate(prompt)

    print("IBM Response Received")

    print(response)

    proposal = response["choices"][0]["message"]["content"]

    print("Returning Proposal")

    return {
        "proposal": proposal
    }