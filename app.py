from flask import Flask, render_template, request, jsonify
from utils.strength import analyze_strength
from utils.breach_check import check_breach

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json()
    password = data.get("password")

    result = analyze_strength(password)

    return jsonify(result)

@app.route("/breach", methods=["POST"])
def breach():
    data = request.get_json()
    password = data.get("password")

    result = check_breach(password)

    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=False)
