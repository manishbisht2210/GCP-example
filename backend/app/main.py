from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import router

app = FastAPI(
    title="NSE Stock Analyzer API",
    description="API for fetching NSE stock data, technical indicators, and AI predictions.",
    version="1.0.0"
)

# Configure CORS for local development and future Cloud Run deployments
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, this should be restricted
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api")

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "NSE Stock Analyzer"}
