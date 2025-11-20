from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import dialog

app = FastAPI(title="Dialog Engineering API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(dialog.router, prefix="/api", tags=["dialog"])

@app.get("/")
async def root():
    return {"message": "Dialog Engineering API"}
