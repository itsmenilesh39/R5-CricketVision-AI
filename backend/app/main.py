
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import check_database

app = FastAPI(
    title="CricketVision AI",
    description="Live Cricket Performance and Biomechanics Analysis",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "application": "CricketVision AI",
        "status": "running",
        "version": "0.1.0"
    }

@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "backend": "online",
        "computer_vision": "not_started",
        "camera_system": "not_connected"
    }



@app.get("/api/health/database")
def database_health():
    try:
        check_database()
        return {"database": "connected"}
    except Exception as error:
        return {
            "database": "disconnected",
            "error": str(error)
        }
