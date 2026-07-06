from fastapi import FastAPI

app = FastAPI(
    title="GrantGenius AI",
    version="1.0.0"
)

@app.get("/")
def home():
    return {
        "message": "Welcome to GrantGenius AI 🚀"
    }