import streamlit as st

from recommender import recommend_songs


# Page configuration
st.set_page_config(
    page_title="MoodWeather AI",
    page_icon="🎵",
    layout="centered"
)


# Title
st.title("🎵 MoodWeather AI")
st.subheader("Music that understands your moment")

st.divider()


# Weather section
st.header("🌦️ Current Context")

col1, col2 = st.columns(2)

with col1:
    weather = st.selectbox(
        "Weather",
        [
            "Sunny",
            "Rainy",
            "Cloudy",
            "Clear"
        ]
    )

with col2:
    temperature = st.number_input(
        "Temperature (°C)",
        min_value=-10,
        max_value=50,
        value=25
    )


# Emotion section
st.header("😊 Your Mood")

emotion = st.selectbox(
    "How are you feeling?",
    [
        "Happy",
        "Sad",
        "Calm",
        "Angry",
        "Neutral"
    ]
)


st.divider()


# Recommendation button
if st.button(
    "🎵 Recommend Music",
    use_container_width=True
):

    recommendations = recommend_songs(
        emotion,
        weather
    )

    st.success(
        f"Mood: {emotion} | "
        f"Weather: {weather} | "
        f"Temperature: {temperature}°C"
    )

    st.header("🎧 Recommended Songs")

    for _, song in recommendations.iterrows():

        st.markdown(
            f"### 🎵 {song['title']}"
        )

        st.write(
            f"**Artist:** {song['artist']}"
        )

        st.write(
            f"Genre: {song['genre']} | "
            f"Mood: {song['mood']}"
        )

        match = min(int(song["score"]), 100)

        st.progress(match)

        st.caption(
            f"Recommendation match: {match}%"
        )

        st.divider()