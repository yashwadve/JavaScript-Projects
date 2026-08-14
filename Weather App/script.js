// Form Elements
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const inputError = document.getElementById("input-error");

// State Containers
const cardsGrid = document.getElementById("cards-grid");
const emptyState = document.getElementById("empty-state");
const loadingGrid = document.getElementById("loading-grid");
const errorState = document.getElementById("error-state");

// Simulator Buttons
const btnActive = document.getElementById("btn-active");
const btnEmpty = document.getElementById("btn-empty");
const btnLoading = document.getElementById("btn-loading");
const btnError = document.getElementById("btn-error");

// Locations Count
const locationsCount = document.getElementById("locations-count");


// State Showing 
function showState(stateName) {
    const states = [cardsGrid, emptyState, loadingGrid, errorState];
    states.forEach((state) => {
        state.hidden = true;
    });
    if (stateName === "active") {
        cardsGrid.hidden = false;
    } else if (stateName === "empty") {
        emptyState.hidden = false;
    } else if (stateName === "loading") {
        loadingGrid.hidden = false;
    } else if (stateName === "error") {
        errorState.hidden = false;
    }
    else {
        console.error("Invalid state name");
    }
}


const buttons = [btnActive, btnEmpty, btnLoading, btnError];

buttons.forEach((button) => {
    button.addEventListener("click", () => {

        buttons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        if (button === btnActive) {
            showState("active");
        } else if (button === btnEmpty) {
            showState("empty");
        } else if (button === btnLoading) {
            showState("loading");
        } else if (button === btnError) {
            showState("error");
        }

    });
});


searchForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const cityName = cityInput.value.trim();

    if (cityName === "") {
        inputError.textContent = "Please enter a city name";
        return;
    }

    inputError.textContent = "";

    await getWeather(cityName);
});


async function getWeather(cityName) {
    showState("loading");

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=9a837ac54875cb00e203d8cf1a0894ee&units=metric`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        const {
            name,
            sys: { country },
            main: {
                temp,
                humidity,
                feels_like
            },
            wind: {
                speed
            },
            weather
        } = data;

        const [weatherInfo] = weather;

        const {
            main,
            description
        } = weatherInfo;

        const themeClass = getThemeClass(main);
        const weatherIcon = getWeatherIcon(main);

        const cityData = {
            name,
            country,
            temp,
            humidity,
            speed,
            feels_like,
            description,
            main,
            themeClass,
            weatherIcon
        };

        const cardHTML = createCardHTML(cityData);

        cardsGrid.innerHTML = cardHTML;

        const count = cardsGrid.children.length;

        locationsCount.textContent =
            `${count} ${count === 1 ? "city" : "cities"} active`;

        cityInput.value = "";

        showState("active");

    } catch (error) {

        console.error(error);

        errorState.textContent = error.message;

        showState("error");
    } 
}


function getThemeClass(main) {

    if (main === "Clear") {
        return "theme-sunny";
    }

    if (
        main === "Rain" ||
        main === "Drizzle" ||
        main === "Thunderstorm"
    ) {
        return "theme-rainy";
    }

    return "theme-windy";
}


function getWeatherIcon(main) {

    if (main === "Clear") return "☀️";
    if (main === "Clouds") return "☁️";
    if (main === "Rain") return "🌧️";
    if (main === "Drizzle") return "🌦️";
    if (main === "Thunderstorm") return "⛈️";
    if (main === "Snow") return "❄️";
    if (main === "Mist") return "🌫️";

    return "☁️";
}


function createCardHTML(cityData) {

    const {
        name,
        country,
        temp,
        humidity,
        speed,
        feels_like,
        description,
        main,
        themeClass,
        weatherIcon
    } = cityData;

    return `
        <article class="weather-card ${themeClass}">
          <div class="card-top">
            <div>
              <h2 class="city-name">${name}</h2>
              <p class="country-name">${country}</p>
            </div>
            <span class="condition-pill">${main.toUpperCase()}</span>
          </div>

          <div class="card-main">
            <div class="temp-block">
              <span class="temp-value">${Math.round(temp)}°</span><span class="temp-unit">C</span>
            </div>
            <div class="weather-icon-wrap">
              <span class="weather-icon">${weatherIcon}</span>
            </div>
          </div>

          <p class="condition-desc">${description}</p>

          <div class="card-divider"></div>

          <div class="stats-row">
            <div class="stat">
              <span class="stat-icon">💧</span>
              <span class="stat-value">${humidity}%</span>
              <span class="stat-label">Humidity</span>
            </div>
            <div class="stat">
              <span class="stat-icon">🌬️</span>
              <span class="stat-value">${speed} km/h</span>
              <span class="stat-label">Wind</span>
            </div>
            <div class="stat">
              <span class="stat-icon">🌡️</span>
              <span class="stat-value">${Math.round(feels_like)}°C</span>
              <span class="stat-label">Feels like</span>
            </div>
          </div>
        </article>
    `;

}



