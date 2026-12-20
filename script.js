
const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const statusMessage = document.getElementById("status");

const currentWeather = document.getElementById("current-weather");
const forecastSection = document.getElementById("forecast-section");
const forecastContainer = document.getElementById("forecast-container");
const recentCitiesContainer = document.getElementById("recent-cities");

const STORAGE_KEY = "recentWeatherCities";

// Weather descriptions and icons
function getWeatherInfo(code) {
    const weatherCodes = {
        0: ["Clear Sky", "☀️"],
        1: ["Mainly Clear", "🌤️"],
        2: ["Partly Cloudy", "⛅"],
        3: ["Overcast", "☁️"],
        45: ["Foggy", "🌫️"],
        48: ["Rime Fog", "🌫️"],
        51: ["Light Drizzle", "🌦️"],
        53: ["Moderate Drizzle", "🌦️"],
        55: ["Dense Drizzle", "🌧️"],
        61: ["Slight Rain", "🌧️"],
        63: ["Moderate Rain", "🌧️"],
        65: ["Heavy Rain", "🌧️"],
        71: ["Slight Snow", "🌨️"],
        73: ["Moderate Snow", "❄️"],
        75: ["Heavy Snow", "❄️"],
        80: ["Rain Showers", "🌦️"],
        81: ["Moderate Showers", "🌧️"],
        82: ["Heavy Showers", "⛈️"],
        95: ["Thunderstorm", "⛈️"],
        96: ["Thunderstorm with Hail", "⛈️"],
        99: ["Heavy Thunderstorm", "⛈️"]
    };

    return weatherCodes[code] || ["Unknown Weather", "🌡️"];
}

// Display status message
function showStatus(message, type = "") {
    statusMessage.textContent = message;
    statusMessage.className = type;
}

// Get recent searches from LocalStorage
function getRecentCities() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        return Array.isArray(saved) ? saved.slice(0, 5) : [];
    } catch {
        return [];
    }
}

// Save recent city
function saveRecentCity(city) {
    const cities = getRecentCities();

    const updatedCities = [
        city,
        ...cities.filter(item =>
            item.name.toLowerCase() !== city.name.toLowerCase()
        )
    ].slice(0, 5);

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(updatedCities)
        );
    } catch {
        showStatus("Weather loaded, but recent searches could not be saved.");
    }

    displayRecentCities();
}

// Display recent city buttons
function displayRecentCities() {
    const cities = getRecentCities();

    recentCitiesContainer.innerHTML = "";

    if (cities.length === 0) {
        recentCitiesContainer.textContent = "No recent searches yet.";
        return;
    }

    cities.forEach(city => {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = city.name;

        button.addEventListener("click", () => {
            searchWeather(city.name);
        });

        recentCitiesContainer.appendChild(button);
    });
}

// Get city coordinates using Geocoding API
async function getCityCoordinates(city) {
    const url =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("network");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("not-found");
    }

    return data.results[0];
}

// Get weather forecast
async function getWeather(latitude, longitude) {
    const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=5`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("network");
    }

    return await response.json();
}

// Display current weather
function displayCurrentWeather(city, weather) {
    const current = weather.current;
    const info = getWeatherInfo(current.weather_code);

    document.getElementById("city-name").textContent =
        `${city.name}, ${city.country}`;

    document.getElementById("weather-description").textContent =
        info[0];

    document.getElementById("weather-icon").textContent =
        info[1];

    document.getElementById("temperature").textContent =
        `${Math.round(current.temperature_2m)} °C`;

    document.getElementById("wind-speed").textContent =
        `${current.wind_speed_10m} km/h`;

    document.getElementById("feels-like").textContent =
        `${Math.round(current.apparent_temperature)} °C`;

    currentWeather.hidden = false;
}

// Display 5-day forecast
function displayForecast(weather) {
    forecastContainer.innerHTML = "";

    const daily = weather.daily;

    daily.time.forEach((date, index) => {
        const info = getWeatherInfo(daily.weather_code[index]);

        const card = document.createElement("article");
        card.className = "forecast-card";

        const heading = document.createElement("h3");
        const dateObject = new Date(date + "T12:00:00");

        heading.textContent = dateObject.toLocaleDateString(
            "en-US",
            {
                weekday: "short",
                month: "short",
                day: "numeric"
            }
        );

        const icon = document.createElement("div");
        icon.className = "forecast-icon";
        icon.textContent = info[1];

        const description = document.createElement("p");
        description.className = "description";
        description.textContent = info[0];

        const maxTemp = document.createElement("p");
        maxTemp.textContent =
            `Max: ${Math.round(daily.temperature_2m_max[index])} °C`;

        const minTemp = document.createElement("p");
        minTemp.textContent =
            `Min: ${Math.round(daily.temperature_2m_min[index])} °C`;

        const rain = document.createElement("p");
        rain.textContent =
            `Rain: ${daily.precipitation_probability_max[index] ?? "N/A"}%`;

        card.append(
            heading,
            icon,
            description,
            maxTemp,
            minTemp,
            rain
        );

        forecastContainer.appendChild(card);
    });

    forecastSection.hidden = false;
}

// Main search function
async function searchWeather(cityName) {
    const city = cityName.trim();

    if (!city) {
        showStatus("Please enter a city name.", "error");
        cityInput.focus();
        return;
    }

    searchBtn.disabled = true;
    searchBtn.textContent = "Loading...";

    showStatus("⏳ Fetching weather information...");

    currentWeather.hidden = true;
    forecastSection.hidden = true;

    try {
        // Step 1: Find city
        const location = await getCityCoordinates(city);

        // Step 2: Get weather
        const weather = await getWeather(
            location.latitude,
            location.longitude
        );

        // Step 3: Display weather
        displayCurrentWeather(location, weather);
        displayForecast(weather);

        // Step 4: Save recent search
        saveRecentCity({
            name: location.name,
            country: location.country
        });

        showStatus(
            `✓ Weather information loaded for ${location.name}.`,
            "success"
        );

    } catch (error) {
        currentWeather.hidden = true;
        forecastSection.hidden = true;

        if (error.message === "not-found") {
            showStatus(
                "✖ City not found. Please check the spelling and try again.",
                "error"
            );
        } else {
            showStatus(
                "✖ Unable to connect. Please check your internet connection and try again.",
                "error"
            );
        }

    } finally {
        searchBtn.disabled = false;
        searchBtn.textContent = "Search";
    }
}

// Search form submission
form.addEventListener("submit", event => {
    event.preventDefault();
    searchWeather(cityInput.value);
});

// Load recent searches when page opens
displayRecentCities();
