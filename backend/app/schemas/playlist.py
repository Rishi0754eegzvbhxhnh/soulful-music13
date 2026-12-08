from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional
from .song import SongResponse


class PlaylistBase(BaseModel):
    name: str
    description: Optional[str] = ""
    cover_image: Optional[str] = ""


class PlaylistCreate(PlaylistBase):
    pass


class PlaylistUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    cover_image: Optional[str] = None


class PlaylistResponse(PlaylistBase):
    id: int
    user_id: int
    created_at: datetime
    updated_at: datetime
    song_count: int = 0
    
    class Config:
        from_attributes = True


class PlaylistWithSongs(PlaylistResponse):
    songs: List[SongResponse] = []


class AddSongToPlaylist(BaseModel):
    song_id: int
