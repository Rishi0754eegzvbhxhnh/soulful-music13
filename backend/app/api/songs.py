from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from ..core.database import get_db
from ..models.song import Song
from ..schemas.song import SongResponse, SongCreate

router = APIRouter(prefix="/songs", tags=["Songs"])


@router.get("", response_model=List[SongResponse])
def get_songs(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, le=100),
    search: Optional[str] = Query(None),
    genre: Optional[str] = Query(None),
    mood: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    """Get all songs with optional filtering and pagination"""
    query = db.query(Song)
    
    if search:
        search_filter = f"%{search}%"
        query = query.filter(
            (Song.title.ilike(search_filter)) |
            (Song.artist.ilike(search_filter)) |
            (Song.album.ilike(search_filter))
        )
    
    if genre:
        query = query.filter(Song.genre.ilike(f"%{genre}%"))
    
    if mood:
        query = query.filter(Song.mood.ilike(f"%{mood}%"))
    
    songs = query.offset(skip).limit(limit).all()
    return songs


@router.get("/{song_id}", response_model=SongResponse)
def get_song(song_id: int, db: Session = Depends(get_db)):
    """Get a specific song by ID"""
    song = db.query(Song).filter(Song.id == song_id).first()
    if not song:
        raise HTTPException(status_code=404, detail="Song not found")
    return song


@router.get("/trending", response_model=List[SongResponse])
def get_trending_songs(
    limit: int = Query(10, le=50),
    db: Session = Depends(get_db)
):
    """Get trending songs based on popularity"""
    songs = db.query(Song).order_by(Song.popularity.desc()).limit(limit).all()
    return songs


@router.post("", response_model=SongResponse)
def create_song(song: SongCreate, db: Session = Depends(get_db)):
    """Create a new song (admin only - add auth later)"""
    new_song = Song(**song.dict())
    db.add(new_song)
    db.commit()
    db.refresh(new_song)
    return new_song
