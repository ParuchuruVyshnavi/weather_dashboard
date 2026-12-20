# 🌤️ Weather Dashboard with a Public API

🔗 **Live Demo:** [View Weather Dashboard](https://weatherdashboard-olive-eta.vercel.app/)

## 📌 Project Overview

This project is a Weather Dashboard developed as part of my VirtualWork Web Development Internship.

It allows users to search for any city and view its current weather conditions, including temperature and wind speed, along with a 5-day weather forecast.

The application uses the free Open-Meteo API to fetch real-time weather information without requiring an API key.

## 🎯 Objectives

- Fetch live weather data using a public API.
- Implement asynchronous JavaScript using Fetch API and async/await.
- Display current weather information.
- Show a 5-day weather forecast.
- Handle API errors and loading states.
- Store the last five searched cities using LocalStorage.
- Create a responsive weather dashboard.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Fetch API
- Async/Await
- Open-Meteo Geocoding API
- Open-Meteo Weather Forecast API
- LocalStorage
- Git & GitHub
- GitHub Pages

## ✨ Features

- Search weather by city name.
- Display current temperature in Celsius (°C).
- Display wind speed in km/h.
- Show weather conditions with icons.
- Display a 5-day weather forecast.
- Show daily maximum and minimum temperatures.
- Display precipitation probability.
- Loading message while fetching data.
- Handle invalid city names.
- Handle network connection errors.
- Save the last five searched cities.
- Display recent searches as quick-access buttons.
- Preserve recent searches after page refresh.
- Responsive design for mobile, tablet, and desktop.

## 🌐 API Integration

This project uses Open-Meteo APIs.

**1. Geocoding API**

Used to find the latitude and longitude of a searched city.

API Endpoint:

```text
https://geocoding-api.open-meteo.com/v1/search
```

**2. Weather Forecast API**

Used to retrieve current weather conditions and 5-day forecast data.

API Endpoint:

```text
https://api.open-meteo.com/v1/forecast
```

**API Documentation:** https://open-meteo.com/

## 📂 Project Structure

```text
Weather-Dashboard/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🚀 How to Run Locally

1. Clone this repository:

```bash
git clone https://github.com/paruchuruvyshnavi/weather-dashboard.git
```

2. Open the project folder in VS Code.

3. Open `index.html` using the Live Server extension.

4. Search for a city name to view its weather information.

**Note:** An active internet connection is required to fetch weather data from the API.

## 🧪 Testing

The following scenarios were tested:

- Searching for valid city names.
- Searching for invalid city names.
- Checking current temperature and wind speed.
- Displaying the 5-day forecast.
- Handling network errors.
- Saving recent searches.
- Checking recent searches after refreshing the page.
- Testing responsive layouts on different screen sizes.

## 🌐 Deployment

The Weather Dashboard is deployed using GitHub Pages.

**Live Website:**

https://weatherdashboard-olive-eta.vercel.app/

## 👩‍💻 About Me

**Paruchuru Vyshnavi**

B.Tech Electronics and Communication Engineering Student | Aspiring Frontend Developer

I am passionate about frontend development and enjoy building responsive and user-friendly web applications using modern web technologies.

## 📬 Contact Me

- **GitHub:** https://github.com/paruchuruvyshnavi
- **LinkedIn:** https://www.linkedin.com/in/paruchuru-vyshnavi-583a47340/
- **Email:** paruchuruvyshnavi87@gmail.com

---

⭐ Thank you for visiting my Weather Dashboard project!
