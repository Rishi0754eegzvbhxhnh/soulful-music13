from pydantic import BaseModel
from typing import Optional, List
from .song import SongWithScore


class RecommendationRequest(BaseModel):
    mood: Optional[str] = None
    weather: Optional[str] = None
    temperature: Optional[float] = None
    location: Optional[str] = None
    limit: int = 10


class WeatherData(BaseModel):
    temperature: float
    condition: str
    description: str
    humidity: float
    location: str
    icon: str


class RecommendationResponse(BaseModel):
    songs: List[SongWithScore]
    context: dict
    weather_data: Optional[WeatherData] = None
