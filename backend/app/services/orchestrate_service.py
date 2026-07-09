import os
import requests

from dotenv import load_dotenv

load_dotenv()

IBM_API_KEY = os.getenv("IBM_API_KEY")
INSTANCE_URL = os.getenv("IBM_ORCHESTRATE_INSTANCE_URL")
AGENT_ID = os.getenv("IBM_AGENT_ID")


def get_access_token():
    url = "https://iam.cloud.ibm.com/identity/token"

    headers = {
        "Content-Type": "application/x-www-form-urlencoded"
    }

    data = {
        "grant_type": "urn:ibm:params:oauth:grant-type:apikey",
        "apikey": IBM_API_KEY,
    }

    response = requests.post(
        url,
        headers=headers,
        data=data,
    )

    response.raise_for_status()

    return response.json()["access_token"]


def call_orchestrate(messages):

    token = get_access_token()

    url = (
        f"{INSTANCE_URL}/v1/orchestrate/"
        f"{AGENT_ID}/chat/completions"
    )

    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
    }

    payload = {
        "messages": messages,
        "additional_parameters": {},
        "context": {},
        "stream": False,
    }

    response = requests.post(
        url,
        headers=headers,
        json=payload,
    )

    print("========== IBM RESPONSE ==========")
    print("Status:", response.status_code)
    print(response.text)
    print("==================================")

    response.raise_for_status()

    return response.json()


def generate_proposal_with_orchestrate(prompt: str):

    messages = [
        {
            "role": "user",
            "content": [
                {
                    "response_type": "text",
                    "text": prompt,
                }
            ],
        }
    ]

    return call_orchestrate(messages)