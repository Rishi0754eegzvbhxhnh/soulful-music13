from sqlalchemy import Column, Integer, String, Float
from sqlalchemy.orm import relationship
from ..core.database import Base


class Song(Base):
    __tablename__ = "songs"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False, index=True)
    artist = Column(String, nullable=False, index=True)
    genre = Column(String, nullable=False, index=True)
    mood = Column(String, nullable=False, index=True)
    weather = Column(String, nullable=False, index=True)
    energy = Column(String, nullable=False)
    duration = Column(Integer, default=180)  # seconds
    album = Column(String, default="")
    album_art = Column(String, default="")
    audio_url = Column(String, default="")
    popularity = Column(Float, default=0.0)
    year = Column(Integer, default=2024)
    
    # Relationships
    playlist_songs = relationship("PlaylistSong", back_populates="song", cascade="all, delete-orphan")
    favorites = relationship("Favorite", back_populates="song", cascade="all, delete-orphan")
    listening_history = relationship("ListeningHistory", back_populates="song", cascade="all, delete-orphan")
