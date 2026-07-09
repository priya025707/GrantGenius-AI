import json
import os
from pathlib import Path

from dotenv import load_dotenv
from ibm_watsonx_ai import Credentials
from ibm_watsonx_ai.foundation_models import ModelInference

# ---------------- Load .env ----------------

BASE_DIR = Path(__file__).resolve().parents[2]
load_dotenv(BASE_DIR / ".env")

# ---------------- IBM Credentials ----------------

credentials = Credentials(
    url=os.getenv("IBM_URL"),
    api_key=os.getenv("IBM_API_KEY"),
)

# ---------------- IBM Model ----------------

model = ModelInference(
    model_id="meta-llama/llama-3-3-70b-instruct",
    credentials=credentials,
    project_id=os.getenv("IBM_PROJECT_ID"),
)

# ---------------- Proposal Generator ----------------

def generate_proposal(
    startup_name,
    domain,
    stage,
    location,
    funding,
    problem,
    solution,
    target_users,
    grant_title,
):

    system_prompt = """
You are an expert startup funding consultant and grant proposal writer.

Always generate a professional grant proposal.

Never introduce yourself.
Never ask the user questions.
Never continue a conversation.
Never roleplay.

Return ONLY the proposal in Markdown.

Use these exact headings:

# Executive Summary

# Problem Statement

# Proposed Solution

# Innovation

# Target Market

# Expected Impact

# Budget Allocation

# Implementation Timeline

# Conclusion
"""

    user_prompt = f"""
Startup Name: {startup_name}

Domain: {domain}

Stage: {stage}

Location: {location}

Funding Required: {funding}

Problem:
{problem}

Solution:
{solution}

Target Users:
{target_users}

Grant:
{grant_title}

Generate a detailed professional proposal.
"""

    response = model.chat(
        messages=[
            {
                "role": "system",
                "content": system_prompt,
            },
            {
                "role": "user",
                "content": user_prompt,
            },
        ],
        params={
            "temperature": 0.2,
            "max_tokens": 1200,
        },
    )

    return response["choices"][0]["message"]["content"]


# ---------------- AI Eligibility Recommendation ----------------

def generate_eligibility_recommendation(
    domain,
    stage,
    location,
    funding,
    grant_category,
    overall_score,
):

    prompt = f"""
You are an expert startup funding advisor.

A startup has been evaluated for a government grant.

Startup Domain:
{domain}

Startup Stage:
{stage}

Location:
{location}

Funding Required:
{funding}

Grant Category:
{grant_category}

Overall Match Score:
{overall_score}%

Write a professional recommendation.

Explain:
1. Why this startup matches the grant.
2. What strengths improve eligibility.
3. Two suggestions to strengthen the application.

Keep it under 150 words.

Do NOT use headings.
"""

    response = model.chat(
        messages=[
            {
                "role": "system",
                "content": "You are an expert government grant consultant."
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        params={
            "temperature": 0.3,
            "max_tokens": 220,
        },
    )

    return response["choices"][0]["message"]["content"]


# ---------------- Startup Analyzer ----------------

def analyze_startup(description):

    prompt = f"""
You are an expert startup analyst.

Analyze the startup description below.

Return ONLY valid JSON.

Do NOT include markdown.
Do NOT include explanations.
Do NOT wrap the JSON inside ```json.
Every field must have a value.
If a value cannot be determined, use an empty string "".

Use this exact schema:

{{
  "startup_name": "",
  "domain": "",
  "stage": "",
  "funding": "",
  "problem": "",
  "solution": "",
  "target_users": "",
  "summary": "",
  "grant_categories": []
}}

Startup Description:

{description}
"""

    response = model.chat(
        messages=[
            {
                "role": "system",
                "content": "You are an AI startup analyst."
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        params={
            "temperature": 0.2,
            "max_tokens": 500,
        },
    )

    content = response["choices"][0]["message"]["content"]

    # Remove markdown if the model wraps JSON in ```json
    content = content.replace("```json", "").replace("```", "").strip()

    return json.loads(content)