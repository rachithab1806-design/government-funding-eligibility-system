
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.api.auth import router as auth_router
from backend.app.api.dashboard import router as dashboard_router
from backend.app.api.student_projects import router as student_projects_router
from backend.app.api.funding_schemes import router as funding_schemes_router
from backend.app.api.eligibility_criteria import router as eligibility_criteria_router
from backend.app.api.eligibility_assessment import router as eligibility_assessment_router
from backend.app.api.assessment_history import router as assessment_history_router
from backend.app.api.lecturer_projects import router as lecturer_projects_router

app = FastAPI(
    title="Government Funding Eligibility Assessment System",
    description="API for assessing student projects against government funding scheme criteria.",
    version="1.0.0",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Register API routers
app.include_router(auth_router)
app.include_router(dashboard_router)
app.include_router(student_projects_router)
app.include_router(funding_schemes_router)
app.include_router(eligibility_criteria_router)
app.include_router(eligibility_assessment_router)
app.include_router(assessment_history_router)
app.include_router(lecturer_projects_router)


@app.get("/")
def read_root():
    return {
        "message": "Government Funding Eligibility Assessment System API is running"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}
