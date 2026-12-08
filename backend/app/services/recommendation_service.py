from typing import List, Optional, Dict
from sqlalchemy.orm import Session
from sqlalchemy import func
import pandas as pd
import numpy as np
from ..models.song import Song
from ..models.listening_history import ListeningHistory
from ..models.favorite import Favorite
from ..schemas.song import SongWithScore


class RecommendationEngine:
    
    # Mood categories and their relationships
    MOOD_RELATIONSHIPS = {
        "Happy": ["Energetic", "Motivated", "Neutral"],
        "Sad": ["Calm", "Relaxed"],
        "Calm": ["Relaxed", "Neutral", "Sad"],
        "Angry": ["Energetic", "Motivated"],
        "Neutral": ["Happy", "Calm"],
        "Energetic": ["Happy", "Motivated"],
        "Motivated": ["Energetic", "Happy"],
        "Relaxed": ["Calm", "Neutral"],
        "Romantic": ["Happy", "Calm"],
        "Focused": ["Calm", "Neutral"],
        "Sleepy": ["Calm", "Relaxed"]
    }
    
    # Weather to genre mapping
    WEATHER_GENRES = {
        "Rainy": ["Acoustic", "Lo-fi", "Indie", "Jazz"],
        "Sunny": ["Pop", "Dance", "Electronic", "Reggae"],
        "Cloudy": ["Indie", "Rock", "Alternative"],
        "Clear": ["Pop", "Electronic", "Dance"],
        "Thunderstorm": ["Classical", "Ambient", "Rock"],
        "Snow": ["Jazz", "Classical", "Acoustic"]
    }
    
    @staticmethod
    def calculate_score(
        song: Song,
        mood: Optional[str],
        weather: Optional[str],
        temperature: Optional[float],
        user_favorites: List[int],
        user_history: Dict[int, int],
        weather_preferences: Optional[Dict] = None
    ) -> tuple[float, str]:
        """
        Advanced scoring algorithm combining multiple factors
        Returns (score, reason)
        """
        score = 0.0
        reasons = []
        
        # Mood matching (40 points)
        if mood:
            mood_lower = mood.lower().capitalize()
            song_mood = song.mood.lower().capitalize()
            
            if song_mood == mood_lower:
                score += 40
                reasons.append(f"Perfect mood match: {mood}")
            elif mood_lower in RecommendationEngine.MOOD_RELATIONSHIPS:
                related_moods = RecommendationEngine.MOOD_RELATIONSHIPS[mood_lower]
                if song_mood in related_moods:
                    score += 20
                    reasons.append(f"Related mood: {song_mood}")
        
        # Weather matching (30 points)
        if weather:
            weather_cap = weather.capitalize()
            song_weather = song.weather.capitalize()
            
            if song_weather == weather_cap:
                score += 30
                reasons.append(f"Weather match: {weather}")
            elif weather_cap in RecommendationEngine.WEATHER_GENRES:
                preferred_genres = RecommendationEngine.WEATHER_GENRES[weather_cap]
                if song.genre in preferred_genres:
                    score += 15
                    reasons.append(f"Weather-appropriate genre: {song.genre}")
        
        # Temperature-based energy matching (10 points)
        if temperature is not None:
            if temperature < 15 and song.energy.lower() in ["low", "medium"]:
                score += 10
                reasons.append("Cool weather energy match")
            elif temperature > 25 and song.energy.lower() in ["high", "medium"]:
                score += 10
                reasons.append("Warm weather energy match")
        
        # User favorites bonus (15 points)
        if song.id in user_favorites:
            score += 15
            reasons.append("User favorite")
        
        # Listening history bonus (10 points, decaying with frequency)
        if song.id in user_history:
            play_count = user_history[song.id]
            history_score = min(10, play_count * 2)
            score += history_score
            if play_count > 0:
                reasons.append("Previously enjoyed")
        
        # Popularity bonus (5 points)
        score += song.popularity * 5
        
        # Weather preferences from API (bonus)
        if weather_preferences:
            if song.mood in weather_preferences.get("preferred_moods", []):
                score += 5
            if song.genre in weather_preferences.get("preferred_genres", []):
                score += 5
            if song.energy.capitalize() == weather_preferences.get("preferred_energy", ""):
                score += 5
        
        # Normalize score to 0-100
        score = min(100, score)
        
        reason = " • ".join(reasons) if reasons else "Suggested for you"
        
        return score, reason
    
    @staticmethod
    def get_recommendations(
        db: Session,
        user_id: Optional[int] = None,
        mood: Optional[str] = None,
        weather: Optional[str] = None,
        temperature: Optional[float] = None,
        weather_preferences: Optional[Dict] = None,
        limit: int = 10
    ) -> List[SongWithScore]:
        """Generate personalized recommendations"""
        
        # Get user preferences if user is logged in
        user_favorites = []
        user_history = {}
        
        if user_id:
            favorites = db.query(Favorite.song_id).filter(Favorite.user_id == user_id).all()
            user_favorites = [f[0] for f in favorites]
            
            history = db.query(
                ListeningHistory.song_id,
                func.count(ListeningHistory.id).label('count')
            ).filter(
                ListeningHistory.user_id == user_id
            ).group_by(ListeningHistory.song_id).all()
            
            user_history = {h[0]: h[1] for h in history}
        
        # Get all songs
        songs = db.query(Song).all()
        
        # Calculate scores for each song
        scored_songs = []
        for song in songs:
            score, reason = RecommendationEngine.calculate_score(
                song,
                mood,
                weather,
                temperature,
                user_favorites,
                user_history,
                weather_preferences
            )
            
            song_with_score = SongWithScore(
                **song.__dict__,
                score=score,
                reason=reason
            )
            scored_songs.append(song_with_score)
        
        # Sort by score and return top results
        scored_songs.sort(key=lambda x: x.score, reverse=True)
        
        # Add diversity - don't return all songs from same artist
        diverse_recommendations = []
        seen_artists = set()
        artist_count = {}
        
        for song in scored_songs:
            if len(diverse_recommendations) >= limit:
                break
            
            # Allow max 2 songs per artist in top recommendations
            if artist_count.get(song.artist, 0) < 2:
                diverse_recommendations.append(song)
                artist_count[song.artist] = artist_count.get(song.artist, 0) + 1
        
        return diverse_recommendations[:limit]
