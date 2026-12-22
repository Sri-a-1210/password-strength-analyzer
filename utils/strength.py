from zxcvbn import zxcvbn

def analyze_strength(password):
    result = zxcvbn(password)

    return {
    "score": result["score"],
    "crack_time": result["crack_times_display"]["online_no_throttling_10_per_second"],
    "entropy": result["guesses_log10"],
    "feedback": result["feedback"]
}