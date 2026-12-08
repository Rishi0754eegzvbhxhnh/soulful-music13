# 🎵 Soulful Music - AI-Powered Music Streaming Platform

> Music that understands your weather and mood

A premium, Spotify-inspired music streaming platform with intelligent AI-powered recommendations based on weather conditions and mood analysis.

## ✨ Features

### 🎯 Core Features
- **AI-Powered Recommendations** - Advanced scoring algorithm combining multiple factors
- **Weather-Based Music** - Real-time weather API integration with OpenWeatherMap
- **Mood-Based Playlists** - 8 mood categories with smart genre mapping
- **User Authentication** - Secure JWT-based auth system
- **Personal Library** - Favorites, playlists, and listening history
- **Advanced Music Player** - Play, pause, skip, shuffle, repeat, volume control
- **Search & Discovery** - Find songs by title, artist, album, or genre
- **Responsive Design** - Premium dark theme with Spotify-inspired UI

### 🎨 UI/UX
- Spotify-inspired green accent colors (#1DB954)
- Smooth animations with Framer Motion
- Interactive hover effects
- Loading states and skeleton screens
- Mobile-responsive layout
- Persistent bottom music player
- Left sidebar navigation

### 🤖 AI Recommendation Engine
The recommendation system uses a sophisticated scoring algorithm:

```
Mood Match (40 points)
+ Weather Match (30 points)
+ Temperature-Energy Alignment (10 points)
+ User Favorites Bonus (15 points)
+ Listening History (10 points)
+ Popularity Score (5 points)
+ Weather API Preferences (bonus)
= Total Score (0-100)
```

## 🏗️ Architecture

### Backend (FastAPI + Python)
```
backend/
├── app/
│   ├── api/              # API endpoints
│   │   ├── auth.py       # Authentication
│   │   ├── songs.py      # Song CRUD
│   │   ├── recommendations.py
│   │   ├── playlists.py
│   │   ├── favorites.py
│   │   └── history.py
│   ├── core/             # Core configuration
│   │   ├── config.py
│   │   ├── database.py
│   │   └── security.py
│   ├── models/           # SQLAlchemy models
│   │   ├── user.py
│   │   ├── song.py
│   │   ├── playlist.py
│   │   ├── favorite.py
│   │   └── listening_history.py
│   ├── schemas/          # Pydantic schemas
│   ├── services/         # Business logic
│   │   ├── recommendation_service.py
│   │   └── weather_service.py
│   └── main.py          # FastAPI app
└── requirements.txt
```

### Frontend (React + Vite)
```
frontend/
├── src/
│   ├── api/              # API client
│   ├── components/       # Reusable components
│   │   ├── Layout.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Player.jsx
│   │   └── SongCard.jsx
│   ├── pages/            # Page components
│   │   ├── Home.jsx
│   │   ├── WeatherMusic.jsx
│   │   ├── MoodMusic.jsx
│   │   ├── Discover.jsx
│   │   ├── Search.jsx
│   │   ├── Favorites.jsx
│   │   ├── Playlists.jsx
│   │   └── History.jsx
│   ├── store/            # Zustand state management
│   │   ├── authStore.js
│   │   └── playerStore.js
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## 🚀 Setup & Installation

### Prerequisites
- Python 3.8+
- Node.js 18+
- OpenWeatherMap API key (optional for weather features)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Configure environment:
```bash
cp .env.example .env
```

Edit `.env` and add your OpenWeatherMap API key:
```
OPENWEATHER_API_KEY=your_api_key_here
```

5. Initialize database and seed songs:
```bash
python app/scripts/seed_database.py
```

6. Run the server:
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API will be available at: http://localhost:8000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment:
```bash
cp .env.example .env
```

4. Run development server:
```bash
npm run dev
```

Frontend will be available at: http://localhost:3000

## 📖 API Documentation

Once the backend is running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

### Key Endpoints

**Authentication:**
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user

**Songs:**
- `GET /api/songs` - Get all songs (with filters)
- `GET /api/songs/{id}` - Get song by ID
- `GET /api/songs/trending` - Get trending songs

**Recommendations:**
- `POST /api/recommendations` - Get AI recommendations
- `GET /api/recommendations/weather/{location}` - Weather-based
- `GET /api/recommendations/mood/{mood}` - Mood-based

**Playlists:**
- `GET /api/playlists` - Get user playlists
- `POST /api/playlists` - Create playlist
- `POST /api/playlists/{id}/songs` - Add song to playlist

**Favorites:**
- `GET /api/favorites` - Get favorites
- `POST /api/favorites/{song_id}` - Add favorite
- `DELETE /api/favorites/{song_id}` - Remove favorite

## 🧠 Recommendation Algorithm

### Weather Mapping
```python
WEATHER_GENRES = {
    "Rainy": ["Acoustic", "Lo-fi", "Indie", "Jazz"],
    "Sunny": ["Pop", "Dance", "Electronic", "Reggae"],
    "Cloudy": ["Indie", "Rock", "Alternative"],
    "Clear": ["Pop", "Electronic", "Dance"],
    "Thunderstorm": ["Classical", "Ambient", "Rock"],
    "Snow": ["Jazz", "Classical", "Acoustic"]
}
```

### Mood Relationships
```python
MOOD_RELATIONSHIPS = {
    "Happy": ["Energetic", "Motivated", "Neutral"],
    "Sad": ["Calm", "Relaxed"],
    "Calm": ["Relaxed", "Neutral", "Sad"],
    "Energetic": ["Happy", "Motivated"],
    "Romantic": ["Happy", "Calm"]
}
```

## 🎨 Tech Stack

**Backend:**
- FastAPI - Modern Python web framework
- SQLAlchemy - SQL ORM
- Pydantic - Data validation
- JWT - Authentication
- Pandas/NumPy - Data processing
- OpenWeatherMap API - Weather data

**Frontend:**
- React 18 - UI library
- Vite - Build tool
- Tailwind CSS - Styling
- Framer Motion - Animations
- Zustand - State management
- Axios - HTTP client
- React Router - Navigation
- Lucide React - Icons

**Database:**
- SQLite (development)
- PostgreSQL (production ready)

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Environment variable protection
- SQL injection prevention
- CORS configuration
- Input validation

## 📊 Database Schema

```sql
users (id, email, username, hashed_password, created_at)
songs (id, title, artist, genre, mood, weather, energy)
playlists (id, name, description, user_id, created_at)
playlist_songs (id, playlist_id, song_id, position)
favorites (id, user_id, song_id, created_at)
listening_history (id, user_id, song_id, played_at, duration)
```

## 🎯 Future Enhancements

- [ ] Real audio file integration (Spotify API, Apple Music API)
- [ ] Facial emotion detection for mood analysis
- [ ] Collaborative filtering recommendations
- [ ] Social features (follow users, share playlists)
- [ ] Advanced analytics dashboard
- [ ] Offline mode support
- [ ] Voice control integration
- [ ] Music visualization
- [ ] Cross-device sync
- [ ] Advanced search filters

## 👨‍💻 Development

### Adding New Songs

Edit `songs.csv` or use the API:
```python
POST /api/songs
{
  "title": "Song Name",
  "artist": "Artist Name",
  "genre": "Pop",
  "mood": "Happy",
  "weather": "Sunny",
  "energy": "High"
}
```

### Customizing Recommendations

Edit `backend/app/services/recommendation_service.py` to adjust:
- Scoring weights
- Mood relationships
- Weather mappings
- Diversity algorithms

## 📄 License

This project is for educational purposes.

## 👤 Author

**Rishi Kumar**
- GitHub: [@Rishi0754eegzvbhxhnh](https://github.com/Rishi0754eegzvbhxhnh)
- LinkedIn: [kumar-rishi1309](https://linkedin.com/in/kumar-rishi1309)

---

**🎵 Soulful Music - Music that understands your moment**
