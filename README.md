# 🎵 MoodWeather AI

> Music that understands your moment.

MoodWeather AI is a simple music recommendation web app that recommends songs based on the user's **mood, weather, and temperature**.

## ✨ Features

- 🌦️ Select current weather
- 🌡️ Enter temperature
- 😊 Select your mood
- 🎵 Get recommended songs
- 📊 View recommendation scores
- 🖥️ Simple and interactive Streamlit UI

## 🔄 How It Works

```text
Mood + Weather + Temperature
            ↓
   Recommendation Engine
            ↓
      Song Ranking
            ↓
   🎧 Recommended Songs
````

## 🛠️ Tech Stack

* Python
* Streamlit
* Pandas
* CSV

## 📂 Project Structure

```text
moodweather/
│
├── app.py
├── recommender.py
├── songs.csv
├── weather.py
├── emotion.py
├── requirements.txt
├── .env
└── README.md
```

## ▶️ Run the Project

### 1. Create virtual environment

```bash
python -m venv venv
```

### 2. Activate it

**PowerShell:**

```powershell
.\venv\Scripts\Activate.ps1
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the application

```bash
streamlit run app.py
```

Open:

```text
http://localhost:8501
```

## 🧠 Recommendation Logic

The current prototype uses context-based scoring:

```text
Mood Match
    +
Weather Match
    +
Related Weather Match
    ↓
Recommendation Score
```

The highest-scoring songs are displayed to the user.

## 🤖 Future AI Features

The project will be extended with:

* 📷 Facial emotion detection
* 🌦️ Real-time weather API
* 🤖 AI-based context analysis
* 🎧 Music API integration
* ❤️ User feedback
* 🧠 Personalized recommendations

Future architecture:

```text
Facial Emotion + Weather + User Preference
                    ↓
                   AI
                    ↓
          Personalized Music
```

## 🔐 Privacy

When facial emotion detection is added, facial images should preferably be processed temporarily and not stored unnecessarily.

## 📌 Status

**Working Prototype**

The current version demonstrates music recommendations using mood, weather, and temperature.

## 👨‍💻 Author

**Rishi Kumar**

GitHub: [https://github.com/Rishi0754eegzvbhxhnh](https://github.com/Rishi0754eegzvbhxhnh/soulful-music13.git)
LinkedIn: [https://linkedin.com/in/kumar-rishi1309](https://linkedin.com/in/kumar-rishi1309)

---

### 🎵 MoodWeather AI

**Music that understands your moment.**
