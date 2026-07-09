import json
from pathlib import Path

DATA_FILE = Path(__file__).resolve().parents[1] / "data" / "grants.json"


def load_grants():
    with open(DATA_FILE, "r") as file:
        return json.load(file)


def search_grants(domain):
    grants = load_grants()

    if not domain:
        return grants

    domain = domain.lower()

    results = []

    for grant in grants:
        category = grant.get("category", "").lower()

        if domain in category or category in domain:
            results.append(grant)

    return results if results else grants