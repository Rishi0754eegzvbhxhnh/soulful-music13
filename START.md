# 🚀 Quick Start Guide - Soulful Music

## Prerequisites
- Python 3.8+
- Node.js 18+
- OpenWeatherMap API Key (optional, for weather features)

## Setup Instructions

### 1. Backend Setup (Terminal 1)

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Seed the database with songs
python app/scripts/seed_database.py

# Start the backend server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will run at: http://localhost:8000
API Docs: http://localhost:8000/docs

### 2. Frontend Setup (Terminal 2)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run at: http://localhost:3000

### 3. Optional: Add OpenWeatherMap API Key

1. Get a free API key from: https://openweathermap.org/api
2. Edit `backend/.env`:
   ```
   OPENWEATHER_API_KEY=your_api_key_here
   ```
3. Restart the backend server

## First Steps

1. Open http://localhost:3000
2. Sign up for a new account
3. Try weather-based recommendations
4. Explore mood-based music
5. Create playlists and add favorites

## Default Test Users (if needed)

You can create test users through the UI or API:

```json
{
  "email": "test@example.com",
  "username": "testuser",
  "password": "password123",
  "full_name": "Test User"
}
```

## Features to Try

✅ **Weather Music** - Enter your city name  
✅ **Mood Music** - Select how you're feeling  
✅ **Search** - Find songs by title or artist  
✅ **Create Playlists** - Organize your music  
✅ **Add Favorites** - Save songs you love  
✅ **Music Player** - Play, pause, skip, shuffle  

## Troubleshooting

**Backend won't start?**
- Check Python version: `python --version`
- Make sure virtual environment is activated
- Check if port 8000 is free

**Frontend won't start?**
- Check Node version: `node --version`
- Delete `node_modules` and run `npm install` again
- Check if port 3000 is free

**Database errors?**
- Delete `soulful_music.db` and run seed script again
- Check file permissions

**Weather features not working?**
- Add OpenWeatherMap API key to `backend/.env`
- Check internet connection
- Verify API key is valid

## Production Deployment

For production, you'll need to:

1. Set up PostgreSQL database
2. Configure production environment variables
3. Build frontend: `npm run build`
4. Use a production server (Gunicorn, Nginx)
5. Enable HTTPS
6. Set up proper authentication secrets

## Support

For issues or questions:
- GitHub: https://github.com/Rishi0754eegzvbhxhnh/soulful-music13
- LinkedIn: https://linkedin.com/in/kumar-rishi1309

**🎵 Enjoy Soulful Music!**
