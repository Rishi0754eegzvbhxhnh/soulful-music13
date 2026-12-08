from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional
from ..core.database import get_db
from ..schemas.recommendation import RecommendationRequest, RecommendationResponse, WeatherData
from ..services.recommendation_service import RecommendationEngine
from ..services.weather_service import WeatherService
from ..api.auth import get_current_user_dependency
from ..models.user import User

router = APIRouter(prefix="/recommendations", tags=["Recommendations"])


@router.post("", response_model=RecommendationResponse)
async def get_recommendations(
    request: RecommendationRequest,
    db: Session = Depends(get_db),
    current_user: Optional[User] = None
):
    """Get AI-powered music recommendations based on mood, weather, and temperature"""
    
    weather_data = None
    weather_preferences = None
    actual_weather = request.weather
    actual_temp = request.temperature
    
    # Fetch real-time weather if location is provided
    if request.location:
        weather_info = await WeatherService.get_weather(request.location)
        if weather_info:
            weather_data = WeatherData(**weather_info)
            actual_weather = weather_info["condition"]
            actual_temp = weather_info["temperature"]
            weather_preferences = WeatherService.map_weather_to_recommendation(
                weather_info["condition"],
                weather_info["temperature"]
            )
    
    # Get recommendations
    user_id = current_user.id if current_user else None
    recommendations = RecommendationEngine.get_recommendations(
        db=db,
        user_id=user_id,
        mood=request.mood,
        weather=actual_weather,
        temperature=actual_temp,
        weather_preferences=weather_preferences,
        limit=request.limit
    )
    
    context = {
        "mood": request.mood,
        "weather": actual_weather,
        "temperature": actual_temp,
        "personalized": user_id is not None
    }
    
    return RecommendationResponse(
        songs=recommendations,
        context=context,
        weather_data=weather_data
    )


@router.get("/weather/{location}")
async def get_weather_based_recommendations(
    location: str,
    mood: Optional[str] = Query(None),
    limit: int = Query(10, le=50),
    db: Session = Depends(get_db),
    current_user: Optional[User] = None
):
    """Get weather-based recommendations for a specific location"""
    
    request = RecommendationRequest(
        mood=mood,
        location=location,
        limit=limit
    )
    
    return await get_recommendations(request, db, current_user)


@router.get("/mood/{mood}")
def get_mood_based_recommendations(
    mood: str,
    limit: int = Query(10, le=50),
    db: Session = Depends(get_db),
    current_user: Optional[User] = None
):
    """Get mood-based recommendations"""
    
    user_id = current_user.id if current_user else None
    recommendations = RecommendationEngine.get_recommendations(
        db=db,
        user_id=user_id,
        mood=mood,
        limit=limit
    )
    
    return {
        "songs": recommendations,
        "context": {"mood": mood, "personalized": user_id is not None}
    }
