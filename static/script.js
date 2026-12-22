const passwordInput = document.getElementById("passwordInput");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const crackTime = document.getElementById("crackTime");
const suggestions = document.getElementById("suggestions");
const toggleBtn = document.getElementById("togglePassword");

passwordInput.addEventListener("input", async () => {
    const password = passwordInput.value;

    if (!password) {
        resetUI();
        return;
    }

    try {
        // Strength analysis
        const response = await fetch("/analyze", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ password })
        });

        const data = await response.json();
        updateUI(data);

        // Breach check
        const breachResponse = await fetch("/breach", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ password })
        });

        const breachData = await breachResponse.json();
        updateBreachUI(breachData);

    } catch (error) {
        console.error("Error:", error);
    }
});

function updateUI(data) {

    const strengthLevels = ["Very Weak", "Weak", "Medium", "Strong", "Very Strong"];
    const colors = ["bg-red-600", "bg-orange-500", "bg-yellow-500", "bg-blue-500", "bg-green-500"];

    const entropyDisplay = document.getElementById("entropyScore");
    entropyDisplay.textContent =
            `Estimated Guesses (log10): ${data.entropy.toFixed(2)}`;

    strengthBar.style.transition = "width 0.4s ease-in-out";
    strengthBar.style.width = `${(data.score + 1) * 20}%`;
    strengthBar.className = `h-3 rounded-full ${colors[data.score]}`;

    strengthText.textContent = `Strength: ${strengthLevels[data.score]}`;
    crackTime.textContent = `Estimated Crack Time: ${data.crack_time}`;

    suggestions.innerHTML = "";

    if (data.feedback.warning) {
        const li = document.createElement("li");
        li.textContent = data.feedback.warning;
        suggestions.appendChild(li);
    }

    data.feedback.suggestions.forEach(s => {
        const li = document.createElement("li");
        li.textContent = s;
        suggestions.appendChild(li);
    });
}

function updateBreachUI(breachData) {
    const breachAlert = document.getElementById("breachAlert");

    if (breachData.breached) {
        breachAlert.classList.remove("hidden");
        breachAlert.textContent =
            `⚠ This password was found ${breachData.count} times in known data breaches.`;
    } else {
        breachAlert.classList.add("hidden");
    }
}

function resetUI() {
    strengthBar.style.width = "0%";
    strengthText.textContent = "";
    crackTime.textContent = "";
    suggestions.innerHTML = "";
    document.getElementById("entropyScore").textContent = "";
    document.getElementById("breachAlert").classList.add("hidden");
}

// Toggle show/hide password
toggleBtn.addEventListener("click", () => {
    const type =
        passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
});
