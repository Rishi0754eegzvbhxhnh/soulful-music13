from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.config import settings
from .core.database import engine, Base
from .api import auth, songs, recommendations, playlists, favorites, history

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Soulful Music API",
    description="AI-Powered Weather-Based Music Streaming Platform",
    version="2.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api")
app.include_router(songs.router, prefix="/api")
app.include_router(recommendations.router, prefix="/api")
app.include_router(playlists.router, prefix="/api")
app.include_router(favorites.router, prefix="/api")
app.include_router(history.router, prefix="/api")


@app.get("/")
def root():
    return {
        "message": "Welcome to Soulful Music API",
        "version": "2.0.0",
        "features": [
            "AI-Powered Recommendations",
            "Weather-Based Music Discovery",
            "Mood-Based Playlists",
            "User Authentication",
            "Personal Library Management"
        ]
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}
