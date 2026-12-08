from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..core.database import get_db
from ..models.playlist import Playlist, PlaylistSong
from ..models.user import User
from ..schemas.playlist import (
    PlaylistCreate,
    PlaylistUpdate,
    PlaylistResponse,
    PlaylistWithSongs,
    AddSongToPlaylist
)
from ..api.auth import get_current_user_dependency

router = APIRouter(prefix="/playlists", tags=["Playlists"])


@router.get("", response_model=List[PlaylistResponse])
def get_user_playlists(
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Get all playlists for the current user"""
    playlists = db.query(Playlist).filter(Playlist.user_id == current_user.id).all()
    
    # Add song count
    for playlist in playlists:
        playlist.song_count = db.query(PlaylistSong).filter(
            PlaylistSong.playlist_id == playlist.id
        ).count()
    
    return playlists


@router.post("", response_model=PlaylistResponse)
def create_playlist(
    playlist_data: PlaylistCreate,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Create a new playlist"""
    new_playlist = Playlist(
        **playlist_data.dict(),
        user_id=current_user.id
    )
    
    db.add(new_playlist)
    db.commit()
    db.refresh(new_playlist)
    new_playlist.song_count = 0
    
    return new_playlist


@router.get("/{playlist_id}", response_model=PlaylistWithSongs)
def get_playlist(
    playlist_id: int,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Get a specific playlist with songs"""
    playlist = db.query(Playlist).filter(
        Playlist.id == playlist_id,
        Playlist.user_id == current_user.id
    ).first()
    
    if not playlist:
        raise HTTPException(status_code=404, detail="Playlist not found")
    
    # Get songs
    playlist_songs = db.query(PlaylistSong).filter(
        PlaylistSong.playlist_id == playlist_id
    ).order_by(PlaylistSong.position).all()
    
    songs = [ps.song for ps in playlist_songs]
    playlist.songs = songs
    playlist.song_count = len(songs)
    
    return playlist


@router.put("/{playlist_id}", response_model=PlaylistResponse)
def update_playlist(
    playlist_id: int,
    playlist_data: PlaylistUpdate,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Update a playlist"""
    playlist = db.query(Playlist).filter(
        Playlist.id == playlist_id,
        Playlist.user_id == current_user.id
    ).first()
    
    if not playlist:
        raise HTTPException(status_code=404, detail="Playlist not found")
    
    update_data = playlist_data.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(playlist, key, value)
    
    db.commit()
    db.refresh(playlist)
    
    return playlist


@router.delete("/{playlist_id}")
def delete_playlist(
    playlist_id: int,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Delete a playlist"""
    playlist = db.query(Playlist).filter(
        Playlist.id == playlist_id,
        Playlist.user_id == current_user.id
    ).first()
    
    if not playlist:
        raise HTTPException(status_code=404, detail="Playlist not found")
    
    db.delete(playlist)
    db.commit()
    
    return {"message": "Playlist deleted successfully"}


@router.post("/{playlist_id}/songs", response_model=PlaylistResponse)
def add_song_to_playlist(
    playlist_id: int,
    song_data: AddSongToPlaylist,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Add a song to a playlist"""
    playlist = db.query(Playlist).filter(
        Playlist.id == playlist_id,
        Playlist.user_id == current_user.id
    ).first()
    
    if not playlist:
        raise HTTPException(status_code=404, detail="Playlist not found")
    
    # Check if song already in playlist
    existing = db.query(PlaylistSong).filter(
        PlaylistSong.playlist_id == playlist_id,
        PlaylistSong.song_id == song_data.song_id
    ).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="Song already in playlist")
    
    # Get max position
    max_position = db.query(PlaylistSong).filter(
        PlaylistSong.playlist_id == playlist_id
    ).count()
    
    new_playlist_song = PlaylistSong(
        playlist_id=playlist_id,
        song_id=song_data.song_id,
        position=max_position
    )
    
    db.add(new_playlist_song)
    db.commit()
    
    return playlist


@router.delete("/{playlist_id}/songs/{song_id}")
def remove_song_from_playlist(
    playlist_id: int,
    song_id: int,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
):
    """Remove a song from a playlist"""
    playlist = db.query(Playlist).filter(
        Playlist.id == playlist_id,
        Playlist.user_id == current_user.id
    ).first()
    
    if not playlist:
        raise HTTPException(status_code=404, detail="Playlist not found")
    
    playlist_song = db.query(PlaylistSong).filter(
        PlaylistSong.playlist_id == playlist_id,
        PlaylistSong.song_id == song_id
    ).first()
    
    if not playlist_song:
        raise HTTPException(status_code=404, detail="Song not in playlist")
    
    db.delete(playlist_song)
    db.commit()
    
    return {"message": "Song removed from playlist"}
