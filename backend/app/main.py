from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.proposal import router as proposal_router
from app.api.grants import router as grants_router
from app.api.eligibility import router as eligibility_router
from app.api.auth import router as auth_router
from app.api.copilot import router as copilot_router
from app.api.analyze import router as analyze_router

app = FastAPI(
    title="GrantGenius AI",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(
    grants_router,
    prefix="/api",
    tags=["Grants"],
)
app.include_router(
    proposal_router,
    prefix="/api",
    tags=["Proposal"],
)
app.include_router(
    eligibility_router,
    prefix="/api",
    tags=["Eligibility"],
)
app.include_router(
    auth_router,
    prefix="/api",
    tags=["Authentication"],
)
app.include_router(
    analyze_router,
    prefix="/api",
    tags=["Startup Analysis"],
)
# -------------------------------------------------------
# Home
# -------------------------------------------------------

@app.get("/")
def home():
    return {
        "message": "Welcome to GrantGenius AI 🚀"
    }

# -------------------------------------------------------
# Health
# -------------------------------------------------------

@app.get("/api/health")
def health():
    return {
        "status": "Backend Running ✅"
    }  
app.include_router(
    copilot_router,
    prefix="/api",
    tags=["AI Copilot"],
)
