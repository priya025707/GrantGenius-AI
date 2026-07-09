from app.services.orchestrate_service import get_access_token

token = get_access_token()

print(token[:50])
