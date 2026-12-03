
// =====================================
// AGRINOVA AI - MAIN JAVASCRIPT
// =====================================


// =====================================
// 1. WEATHER DASHBOARD
// =====================================

const weatherData = {
    Hyderabad: {
        temperature: 28,
        humidity: 55,
        rainfall: 5,
        condition: "Partly Cloudy"
    },
    Delhi: {
        temperature: 22,
        humidity: 45,
        rainfall: 2,
        condition: "Clear"
    },
    Mumbai: {
        temperature: 29,
        humidity: 70,
        rainfall: 1,
        condition: "Humid"
    },
    Bengaluru: {
        temperature: 24,
        humidity: 60,
        rainfall: 3,
        condition: "Cloudy"
    },
    Chennai: {
        temperature: 29,
        humidity: 68,
        rainfall: 4,
        condition: "Partly Cloudy"
    },
    Kolkata: {
        temperature: 26,
        humidity: 65,
        rainfall: 3,
        condition: "Cloudy"
    },
    Jaipur: {
        temperature: 24,
        humidity: 40,
        rainfall: 1,
        condition: "Clear"
    },
    Visakhapatnam: {
        temperature: 28,
        humidity: 70,
        rainfall: 5,
        condition: "Humid"
    },
    Pune: {
        temperature: 25,
        humidity: 50,
        rainfall: 2,
        condition: "Partly Cloudy"
    },
    Srinagar: {
        temperature: 8,
        humidity: 55,
        rainfall: 2,
        condition: "Cold"
    }
};

function showWeather() {
    const city = document.getElementById("citySelect").value;
    const data = weatherData[city];

    document.getElementById("weatherResult").innerHTML = `
        <h3>🌤️ ${city}</h3>
        <p>🌡️ Temperature: ${data.temperature}°C</p>
        <p>💧 Humidity: ${data.humidity}%</p>
        <p>🌧️ Sample Rainfall: ${data.rainfall} mm</p>
        <p>☁️ Condition: ${data.condition}</p>
        <p><strong>Sample information only — not live weather.</strong></p>
    `;
}


// =====================================
// 2. CROP RECOMMENDATION SYSTEM
// =====================================

// Example crop profiles for an educational demonstration.
// These are broad illustrative ranges, not validated local
// agronomic recommendations.

const cropProfiles = [
    {
        name: "Rice",
        values: {
            nitrogen: [60, 120],
            phosphorus: [30, 60],
            potassium: [30, 60],
            temperature: [20, 35],
            humidity: [60, 90],
            ph: [5.5, 7.0],
            rainfall: [150, 300]
        }
    },
    {
        name: "Wheat",
        values: {
            nitrogen: [40, 100],
            phosphorus: [30, 60],
            potassium: [20, 60],
            temperature: [10, 25],
            humidity: [40, 70],
            ph: [6.0, 7.5],
            rainfall: [40, 100]
        }
    },
    {
        name: "Maize",
        values: {
            nitrogen: [60, 120],
            phosphorus: [30, 70],
            potassium: [30, 70],
            temperature: [18, 32],
            humidity: [50, 80],
            ph: [5.5, 7.5],
            rainfall: [50, 150]
        }
    },
    {
        name: "Millets",
        values: {
            nitrogen: [20, 60],
            phosphorus: [15, 40],
            potassium: [15, 40],
            temperature: [25, 35],
            humidity: [30, 65],
            ph: [5.5, 8.0],
            rainfall: [20, 80]
        }
    },
    {
        name: "Chickpea",
        values: {
            nitrogen: [20, 50],
            phosphorus: [30, 60],
            potassium: [20, 50],
            temperature: [18, 30],
            humidity: [30, 60],
            ph: [6.0, 8.0],
            rainfall: [30, 90]
        }
    },
    {
        name: "Cotton",
        values: {
            nitrogen: [50, 120],
            phosphorus: [30, 70],
            potassium: [30, 80],
            temperature: [21, 35],
            humidity: [40, 75],
            ph: [5.5, 8.0],
            rainfall: [50, 150]
        }
    }
];


// Convert a number into a range with steps of 20.
// pH uses steps of 2 because the pH scale ends at 14.

function getRange(value, step, unit = "") {
    const lower = Math.floor(value / step) * step;
    const upper = lower + step;

    return `${lower}–${upper} ${unit}`;
}


// Show all input ranges

function displayRanges(data) {
    const rangeResults = document.getElementById("rangeResults");

    const parameters = [
        {
            name: "Nitrogen (N)",
            value: data.nitrogen,
            step: 20,
            unit: ""
        },
        {
            name: "Phosphorus (P)",
            value: data.phosphorus,
            step: 20,
            unit: ""
        },
        {
            name: "Potassium (K)",
            value: data.potassium,
            step: 20,
            unit: ""
        },
        {
            name: "Temperature",
            value: data.temperature,
            step: 20,
            unit: "°C"
        },
        {
            name: "Humidity",
            value: data.humidity,
            step: 20,
            unit: "%"
        },
        {
            name: "Soil pH",
            value: data.ph,
            step: 2,
            unit: ""
        },
        {
            name: "Rainfall",
            value: data.rainfall,
            step: 20,
            unit: "mm"
        }
    ];

    let html = `<h3 class="range-heading">Your Input Range Analysis</h3>`;

    parameters.forEach(parameter => {
        html += `
            <div class="range-card">
                <strong>${parameter.name}</strong>
                <span>Entered: ${parameter.value}</span><br>
                <span>Range: ${
                    getRange(
                        parameter.value,
                        parameter.step,
                        parameter.unit
                    )
                }</span>
            </div>
        `;
    });

    rangeResults.innerHTML = html;
}


// Calculate how closely a value fits a crop's example range.

function rangeScore(value, range) {
    const minimum = range[0];
    const maximum = range[1];

    if (value >= minimum && value <= maximum) {
        return 100;
    }

    const distance = value < minimum
        ? minimum - value
        : value - maximum;

    const width = Math.max(maximum - minimum, 1);

    return Math.max(0, 100 - (distance / width) * 100);
}


// Calculate a simple demonstration suitability score.

function calculateCropScore(data, crop) {
    const keys = [
        "nitrogen",
        "phosphorus",
        "potassium",
        "temperature",
        "humidity",
        "ph",
        "rainfall"
    ];

    let total = 0;

    keys.forEach(key => {
        total += rangeScore(data[key], crop.values[key]);
    });

    return Math.round(total / keys.length);
}


// Handle crop form

document.getElementById("cropForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const data = {
        nitrogen: Number(document.getElementById("nitrogen").value),
        phosphorus: Number(document.getElementById("phosphorus").value),
        potassium: Number(document.getElementById("potassium").value),
        temperature: Number(document.getElementById("temperature").value),
        humidity: Number(document.getElementById("humidity").value),
        ph: Number(document.getElementById("ph").value),
        rainfall: Number(document.getElementById("rainfall").value)
    };

    const valid =
        data.nitrogen >= 0 && data.nitrogen <= 300 &&
        data.phosphorus >= 0 && data.phosphorus <= 300 &&
        data.potassium >= 0 && data.potassium <= 300 &&
        data.temperature >= -20 && data.temperature <= 70 &&
        data.humidity >= 0 && data.humidity <= 100 &&
        data.ph >= 0 && data.ph <= 14 &&
        data.rainfall >= 0 && data.rainfall <= 1000;

    if (!valid) {
        document.getElementById("cropResult").innerHTML =
            "<p>Please enter valid values within the specified limits.</p>";
        return;
    }

    displayRanges(data);

    const rankedCrops = cropProfiles.map(crop => ({
        name: crop.name,
        score: calculateCropScore(data, crop)
    }));

    rankedCrops.sort((a, b) => b.score - a.score);

    const topCrops = rankedCrops.slice(0, 3);

    let resultHTML = `
        <h3>🌾 Crop Recommendations</h3>
        <p>Based on your entered values, these crops have the closest
        match to the example crop profiles:</p>
    `;

    topCrops.forEach((crop, index) => {
        resultHTML += `
            <div class="crop-match">
                <h4>${index + 1}. ${crop.name}</h4>
                <p>Demonstration match score: ${crop.score}%</p>
                <div class="score-track">
                    <div class="score-fill" style="width:${crop.score}%"></div>
                </div>
            </div>
        `;
    });

    resultHTML += `
        <p class="notice">
            These scores are calculated from illustrative ranges.
            They are not probabilities, guaranteed crop outcomes or
            professional farming recommendations. Confirm suitability
            with local agricultural guidance and soil testing.
        </p>
    `;

    document.getElementById("cropResult").innerHTML = resultHTML;
});


// =====================================
// 3. PLANT IMAGE PREVIEW
// =====================================

const plantImage = document.getElementById("plantImage");
const imagePreview = document.getElementById("imagePreview");

plantImage.addEventListener("change", function() {
    const file = this.files[0];

    if (!file) {
        imagePreview.style.display = "none";
        imagePreview.removeAttribute("src");
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image file.");
        this.value = "";
        imagePreview.style.display = "none";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Please select an image smaller than 5 MB.");
        this.value = "";
        imagePreview.style.display = "none";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        imagePreview.src = event.target.result;
        imagePreview.style.display = "block";
    };

    reader.readAsDataURL(file);
});


// =====================================
// 4. PLANT SYMPTOM GUIDE
// =====================================

document.getElementById("symptomButton").addEventListener("click", function() {
    const symptom = document.getElementById("plantSymptom").value;
    const result = document.getElementById("diseaseResult");

    const symptomGuidance = {
        spots: `
            <h4>Possible causes: Leaf spots</h4>
            <p>Leaf spots can be associated with fungal or bacterial
            infections, insect damage or environmental stress.</p>
            <p><strong>Suggestion:</strong> Observe whether the spots
            spread and seek local agricultural advice.</p>
        `,

        yellow: `
            <h4>Possible causes: Yellow leaves</h4>
            <p>Yellowing can be associated with nutrient deficiency,
            excess water, insufficient water or root stress.</p>
            <p><strong>Suggestion:</strong> Check soil moisture and
            consider a soil test.</p>
        `,

        powder: `
            <h4>Possible causes: Powder-like layer</h4>
            <p>A white powder-like appearance may be associated with
            powdery mildew or other surface deposits.</p>
            <p><strong>Suggestion:</strong> Inspect more leaves and
            consult an agricultural expert for confirmation.</p>
        `,

        wilting: `
            <h4>Possible causes: Wilting</h4>
            <p>Wilting can occur because of water stress, root problems,
            high temperature or plant disease.</p>
            <p><strong>Suggestion:</strong> Check soil moisture and
            drainage before deciding how to respond.</p>
        `,

        holes: `
            <h4>Possible causes: Holes in leaves</h4>
            <p>Holes may be caused by insects, caterpillars or physical
            damage.</p>
            <p><strong>Suggestion:</strong> Inspect the leaves for
            visible insects or other signs of damage.</p>
        `,

        none: `
            <h4>No symptoms selected</h4>
            <p>Continue regular plant monitoring. Check leaf colour,
            soil moisture and plant growth.</p>
        `
    };

    if (!symptom) {
        result.innerHTML = "Please select a symptom first.";
        return;
    }

    result.innerHTML = symptomGuidance[symptom] + `
        <p class="notice">
            This is a general symptom guide, not a confirmed disease
            diagnosis. A photograph alone is not analysed by this version.
        </p>
    `;
});


// =====================================
// 5. SMART IRRIGATION CALCULATOR
// =====================================

function checkIrrigation() {
    const crop = document.getElementById("irrigationCrop").value;

    const moistureInput = document.getElementById("soilMoisture").value;
    const tempInput = document.getElementById("irrigationTemp").value;
    const rainInput = document.getElementById("irrigationRain").value;

    const result = document.getElementById("irrigationResult");

    if (
        moistureInput === "" ||
        tempInput === "" ||
        rainInput === ""
    ) {
        result.innerHTML = "Please enter all irrigation values.";
        return;
    }

    const moisture = Number(moistureInput);
    const temperature = Number(tempInput);
    const rainfall = Number(rainInput);

    if (
        !Number.isFinite(moisture) ||
        !Number.isFinite(temperature) ||
        !Number.isFinite(rainfall) ||
        moisture < 0 || moisture > 100 ||
        temperature < -20 || temperature > 70 ||
        rainfall < 0 || rainfall > 1000
    ) {
        result.innerHTML = "Please enter valid values within the allowed limits.";
        return;
    }

    let recommendation = "";
    let explanation = "";

    if (rainfall >= 20) {
        recommendation = "Check the field before adding more water.";
        explanation = "The entered rainfall value is relatively high. Check soil moisture and drainage before irrigating.";
    } else if (moisture < 25) {
        recommendation = "The soil may need watering.";
        explanation = "The entered soil moisture is low. Check the crop's needs and soil condition before watering.";
    } else if (moisture < 45) {
        recommendation = "Monitor soil moisture closely.";
        explanation = "The entered moisture is in a moderate range. Check the crop and soil before deciding whether to irrigate.";
    } else {
        recommendation = "Additional watering may not be needed immediately.";
        explanation = "The entered moisture is relatively high. Avoid unnecessary watering and check drainage.";
    }

    if (temperature >= 35) {
        explanation += " High temperature may increase water loss, so monitor the crop and soil more frequently.";
    }

    const cropAdvice = {
        rice: "Rice water management depends on the growth stage, field system and local recommendations.",
        wheat: "For wheat, consider the crop growth stage and soil moisture before irrigation.",
        maize: "For maize, pay attention to moisture during important growth stages.",
        cotton: "For cotton, consider soil type, crop stage and local irrigation guidance.",
        millets: "Millets are often more drought-tolerant, but watering needs still depend on crop stage and conditions.",
        vegetables: "Vegetable watering needs vary by crop and growth stage. Check the root-zone moisture regularly."
    };

    result.innerHTML = `
        <h4>💧 Irrigation Suggestion</h4>
        <p><strong>Selected crop:</strong> ${crop}</p>
        <p><strong>Recommendation:</strong> ${recommendation}</p>
        <p>${explanation}</p>
        <p><strong>Crop note:</strong> ${cropAdvice[crop]}</p>
        <p class="notice">
            This is a simple educational rule-based suggestion.
            It does not calculate an exact water quantity or operate
            an irrigation system.
        </p>
    `;
}

document.getElementById("irrigationButton").addEventListener("click", checkIrrigation);


// =====================================
// 6. FARMING ASSISTANT CHATBOT
// =====================================

function addChatMessage(message, type) {
    const chatMessages = document.getElementById("chatMessages");

    const messageElement = document.createElement("div");
    messageElement.className =
        type === "user" ? "user-message" : "bot-message";

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}


function getBotReply(question) {
    const text = question.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
        return "Hello! Welcome to AgriNova AI. How can I help you with farming?";
    }

    if (text.includes("rice") || text.includes("paddy")) {
        return "Rice cultivation generally needs suitable temperature, water management and soil conditions. Check local agricultural guidance for your area.";
    }

    if (text.includes("wheat")) {
        return "Wheat is commonly grown in cooler growing conditions. Its suitability depends on variety, season, soil and water availability.";
    }

    if (text.includes("maize")) {
        return "Maize needs suitable soil moisture and nutrients. Monitor the crop during important growth stages.";
    }

    if (text.includes("water") || text.includes("irrigation")) {
        return "Check soil moisture before watering. Consider rainfall, crop type, soil and growth stage. You can also try our Smart Irrigation Assistant.";
    }

    if (text.includes("soil") || text.includes("ph")) {
        return "Soil testing helps understand pH and nutrient levels. Use a local soil testing service for accurate results.";
    }

    if (text.includes("disease") || text.includes("leaf")) {
        return "Observe leaf colour, spots and plant growth. Our Plant Health Guide provides possible causes, but a confirmed diagnosis requires expert assessment.";
    }

    if (text.includes("fertilizer") || text.includes("nitrogen")) {
        return "Fertilizer requirements depend on crop type and soil test results. Avoid applying fertilizer without checking the crop's needs.";
    }

    if (text.includes("weather") || text.includes("rain")) {
        return "You can visit the Weather Dashboard to view sample weather values. They are not live forecasts.";
    }

    if (text.includes("thank")) {
        return "You're welcome! Keep exploring AgriNova AI for more farming information.";
    }

    return "I can help with basic questions about crops, soil, irrigation, plant symptoms and farming. Try asking about one of these topics.";
}


function sendChatMessage() {
    const input = document.getElementById("chatInput");
    const question = input.value.trim();

    if (question === "") {
        return;
    }

    addChatMessage(question, "user");

    const reply = getBotReply(question);

    addChatMessage(reply, "bot");

    input.value = "";
    input.focus();
}


document.getElementById("chatButton").addEventListener("click", sendChatMessage);

document.getElementById("chatInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendChatMessage();
    }
});


// =====================================
// 7. WEBSITE STARTUP
// =====================================

console.log("AgriNova AI website loaded successfully!");
