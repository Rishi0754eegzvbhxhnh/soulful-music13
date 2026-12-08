import httpx
from typing import Optional, Dict
from ..core.config import settings


class WeatherService:
    BASE_URL = "https://api.openweathermap.org/data/2.5/weather"
    
    @staticmethod
    async def get_weather(location: str) -> Optional[Dict]:
        """Fetch weather data from OpenWeatherMap API"""
        if not settings.OPENWEATHER_API_KEY:
            return None
        
        try:
            async with httpx.AsyncClient() as client:
                response = await client.get(
                    WeatherService.BASE_URL,
                    params={
                        "q": location,
                        "appid": settings.OPENWEATHER_API_KEY,
                        "units": "metric"
                    },
                    timeout=10.0
                )
                response.raise_for_status()
                data = response.json()
                
                return {
                    "temperature": data["main"]["temp"],
                    "condition": data["weather"][0]["main"],
                    "description": data["weather"][0]["description"],
                    "humidity": data["main"]["humidity"],
                    "location": data["name"],
                    "icon": data["weather"][0]["icon"]
                }
        except Exception as e:
            print(f"Weather API error: {e}")
            return None
    
    @staticmethod
    def map_weather_to_recommendation(weather_condition: str, temperature: float) -> Dict:
        """Map weather conditions to music preferences"""
        condition = weather_condition.lower()
        
        # Weather-based mood mapping
        weather_moods = {
            "rain": ["Calm", "Sad", "Relaxed"],
            "drizzle": ["Calm", "Relaxed"],
            "thunderstorm": ["Energetic", "Angry"],
            "snow": ["Calm", "Happy"],
            "clear": ["Happy", "Energetic"],
            "clouds": ["Neutral", "Calm"],
            "mist": ["Calm", "Neutral"],
            "fog": ["Calm", "Neutral"]
        }
        
        # Temperature-based preferences
        if temperature < 10:
            energy_level = "Low"
            genres = ["Jazz", "Acoustic", "Classical"]
        elif temperature < 20:
            energy_level = "Medium"
            genres = ["Indie", "Pop", "Rock"]
        else:
            energy_level = "High"
            genres = ["Pop", "Dance", "Electronic"]
        
        moods = weather_moods.get(condition, ["Happy", "Neutral"])
        
        return {
            "preferred_moods": moods,
            "preferred_genres": genres,
            "preferred_energy": energy_level,
            "weather_context": weather_condition
        }
