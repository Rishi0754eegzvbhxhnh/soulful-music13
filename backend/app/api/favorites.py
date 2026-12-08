from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..core.database import get_db
from ..models.favorite import Favorite
from ..models.user import User
from ..schemas.song import SongResponse
from ..api.auth import get_current_user_dependency

router = APIRouter(prefix="/favorites", tags=["Favorites"])


@router.get("", response_model=List[SongResponse])
def get_favorites(
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Get all favorite songs for the current user"""
    favorites = db.query(Favorite).filter(
        Favorite.user_id == current_user.id
    ).order_by(Favorite.created_at.desc()).all()
    
    return [fav.song for fav in favorites]


@router.post("/{song_id}")
def add_favorite(
    song_id: int,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Add a song to favorites"""
    # Check if already favorited
    existing = db.query(Favorite).filter(
        Favorite.user_id == current_user.id,
        Favorite.song_id == song_id
    ).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="Song already in favorites")
    
    new_favorite = Favorite(
        user_id=current_user.id,
        song_id=song_id
    )
    
    db.add(new_favorite)
    db.commit()
    
    return {"message": "Song added to favorites"}


@router.delete("/{song_id}")
def remove_favorite(
    song_id: int,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Remove a song from favorites"""
    favorite = db.query(Favorite).filter(
        Favorite.user_id == current_user.id,
        Favorite.song_id == song_id
    ).first()
    
    if not favorite:
        raise HTTPException(status_code=404, detail="Song not in favorites")
    
    db.delete(favorite)
    db.commit()
    
    return {"message": "Song removed from favorites"}


@router.get("/check/{song_id}")
def check_favorite(
    song_id: int,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Check if a song is favorited"""
    favorite = db.query(Favorite).filter(
        Favorite.user_id == current_user.id,
        Favorite.song_id == song_id
    ).first()
    
    return {"is_favorite": favorite is not None}
