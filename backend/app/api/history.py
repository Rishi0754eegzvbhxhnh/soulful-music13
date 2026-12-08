from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime
from ..core.database import get_db
from ..models.listening_history import ListeningHistory
from ..models.user import User
from ..schemas.song import SongResponse
from ..api.auth import get_current_user_dependency

router = APIRouter(prefix="/history", tags=["Listening History"])


@router.get("", response_model=List[SongResponse])
def get_listening_history(
    limit: int = 50,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Get recently played songs"""
    history = db.query(ListeningHistory).filter(
        ListeningHistory.user_id == current_user.id
    ).order_by(ListeningHistory.played_at.desc()).limit(limit).all()
    
    # Remove duplicates, keep most recent
    seen_songs = set()
    unique_songs = []
    
    for record in history:
        if record.song_id not in seen_songs:
            seen_songs.add(record.song_id)
            unique_songs.append(record.song)
    
    return unique_songs


@router.post("/{song_id}")
def add_to_history(
    song_id: int,
    duration_played: int = 0,
    context: str = "",
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Add a song to listening history"""
    new_record = ListeningHistory(
        user_id=current_user.id,
        song_id=song_id,
        duration_played=duration_played,
        context=context
    )
    
    db.add(new_record)
    db.commit()
    
    return {"message": "Added to listening history"}
