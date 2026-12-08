from sqlalchemy import Column, Integer, DateTime, ForeignKey, String
from sqlalchemy.orm import relationship
from datetime import datetime
from ..core.database import Base


class ListeningHistory(Base):
    __tablename__ = "listening_history"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    song_id = Column(Integer, ForeignKey("songs.id"), nullable=False)
    played_at = Column(DateTime, default=datetime.utcnow, index=True)
    duration_played = Column(Integer, default=0)  # seconds
    context = Column(String, default="")  # weather, mood, etc
    
    # Relationships
    user = relationship("User", back_populates="listening_history")
    song = relationship("Song", back_populates="listening_history")
