import pandas as pd


def recommend_songs(emotion, weather, songs_file="songs.csv"):

    songs = pd.read_csv(songs_file)

    weather = weather.lower()
    emotion = emotion.lower()

    def calculate_score(row):

        score = 0

        if row["mood"].lower() == emotion:
            score += 50

        if row["weather"].lower() == weather:
            score += 30

        # Related weather conditions
        if weather in ["rain", "rainy"]:
            if row["weather"].lower() == "rainy":
                score += 10

        if weather in ["clouds", "cloudy"]:
            if row["weather"].lower() == "cloudy":
                score += 10

        if weather in ["clear", "sunny"]:
            if row["weather"].lower() in ["clear", "sunny"]:
                score += 10

        return score

    songs["score"] = songs.apply(calculate_score, axis=1)

    return songs.sort_values(
        by="score",
        ascending=False
    ).head(5)