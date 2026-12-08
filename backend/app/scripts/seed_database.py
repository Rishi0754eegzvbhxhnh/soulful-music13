"""
Script to seed the database with songs from the CSV file
"""
import sys
from pathlib import Path

# Add parent directory to path
sys.path.append(str(Path(__file__).parent.parent.parent))

import pandas as pd
from app.core.database import SessionLocal, engine
from app.models import Base, Song

# Create tables
Base.metadata.create_all(bind=engine)


def seed_songs():
    db = SessionLocal()
    
    try:
        # Check if songs already exist
        existing_count = db.query(Song).count()
        if existing_count > 0:
            print(f"Database already contains {existing_count} songs. Skipping seed.")
            return
        
        # Read CSV file
        csv_path = Path(__file__).parent.parent.parent.parent / "songs.csv"
        df = pd.read_csv(csv_path)
        
        print(f"Loading {len(df)} songs from CSV...")
        
        # Insert songs
        for _, row in df.iterrows():
            song = Song(
                title=row['title'],
                artist=row['artist'],
                genre=row['genre'],
                mood=row['mood'],
                weather=row['weather'],
                energy=row['energy'],
                duration=180,  # Default 3 minutes
                album=row.get('album', ''),
                album_art=row.get('album_art', ''),
                audio_url=row.get('audio_url', ''),
                popularity=0.5,  # Default popularity
                year=2024
            )
            db.add(song)
        
        db.commit()
        print(f"Successfully seeded {len(df)} songs!")
        
    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    seed_songs()
