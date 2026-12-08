from pydantic import BaseModel
from typing import Optional


class SongBase(BaseModel):
    title: str
    artist: str
    genre: str
    mood: str
    weather: str
    energy: str
    duration: int = 180
    album: str = ""
    album_art: str = ""
    audio_url: str = ""
    popularity: float = 0.0
    year: int = 2024


class SongCreate(SongBase):
    pass


class SongResponse(SongBase):
    id: int
    
    class Config:
        from_attributes = True


class SongWithScore(SongResponse):
    score: float = 0.0
    reason: str = ""
