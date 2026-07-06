//   -------------------------------------------------------
// Link Pages
//   -------------------------------------------------------
linkPages();
function linkPages() {
  let navItems = document.querySelectorAll(".nav-item");
  let views = document.querySelectorAll(".view");

  for (let i = 0; i < navItems.length; i++) {
    navItems[i].addEventListener("click", function (e) {
      e.preventDefault();
      for (let j = 0; j < views.length; j++) {
        views[j].classList.remove("active");
      }
      let pageName = navItems[i].getAttribute("href");
      changeHeader(pageName);
      document.querySelector(pageName).classList.add("active");
    });
  }
}

let pageTitle = document.getElementById("page-title");
let pageSubtitle = document.getElementById("page-subtitle");


let headerTitles = {
  dashboard: {
    title: "Dashboard",
    subtitle: "Welcome to your dashboard",
  },

  holidays: {
    title: "Holidays",
    subtitle: "Discover holidays around the world",
  },

  events: {
    title: "Events",
    subtitle: "Find events happening near you",
  },

  weather: {
    title: "Weather",
    subtitle: "Check the weather in your city",
  },

  "long-weekends": {
    title: "Long Weekends",
    subtitle: "Discover long weekends around the world",
  },

  currency: {
    title: "Currency",
    subtitle: "Check currency exchange rates",
  },

  "sun-times": {
    title: "Sun Times",
    subtitle: "Check sunrise and sunset times",
  },

  "my-plans": {
    title: "My Plans",
    subtitle: "Your saved holidays and events",
  },
};

function changeHeader(pageName) {
  pageName = pageName.replace("#", "").replace("-view", "");
  pageTitle.textContent = headerTitles[pageName].title;
  pageSubtitle.textContent = headerTitles[pageName].subtitle;
}

const countryCities = {
    US: [
      {
        name: "New York",
        lat: 40.7128,
        lon: -74.006,
      },
      {
        name: "Los Angeles",
        lat: 34.0522,
        lon: -118.2437,
      },
      {
        name: "Chicago",
        lat: 41.8781,
        lon: -87.6298,
      },
      {
        name: "Miami",
        lat: 25.7617,
        lon: -80.1918,
      },
      {
        name: "San Francisco",
        lat: 37.7749,
        lon: -122.4194,
      },
    ],
    GB: [
      {
        name: "London",
        lat: 51.5074,
        lon: -0.1278,
      },
      {
        name: "Manchester",
        lat: 53.4808,
        lon: -2.2426,
      },
      {
        name: "Edinburgh",
        lat: 55.9533,
        lon: -3.1883,
      },
      {
        name: "Birmingham",
        lat: 52.4862,
        lon: -1.8904,
      },
      {
        name: "Liverpool",
        lat: 53.4084,
        lon: -2.9916,
      },
    ],
    DE: [
      {
        name: "Berlin",
        lat: 52.52,
        lon: 13.405,
      },
      {
        name: "Munich",
        lat: 48.1351,
        lon: 11.582,
      },
      {
        name: "Frankfurt",
        lat: 50.1109,
        lon: 8.6821,
      },
      {
        name: "Hamburg",
        lat: 53.5511,
        lon: 9.9937,
      },
      {
        name: "Cologne",
        lat: 50.9375,
        lon: 6.9603,
      },
    ],
    FR: [
      {
        name: "Paris",
        lat: 48.8566,
        lon: 2.3522,
      },
      {
        name: "Lyon",
        lat: 45.764,
        lon: 4.8357,
      },
      {
        name: "Marseille",
        lat: 43.2965,
        lon: 5.3698,
      },
      {
        name: "Nice",
        lat: 43.7102,
        lon: 7.262,
      },
      {
        name: "Bordeaux",
        lat: 44.8378,
        lon: -0.5792,
      },
    ],
    IT: [
      {
        name: "Rome",
        lat: 41.9028,
        lon: 12.4964,
      },
      {
        name: "Milan",
        lat: 45.4642,
        lon: 9.19,
      },
      {
        name: "Florence",
        lat: 43.7696,
        lon: 11.2558,
      },
      {
        name: "Venice",
        lat: 45.4408,
        lon: 12.3155,
      },
      {
        name: "Naples",
        lat: 40.8518,
        lon: 14.2681,
      },
    ],
    ES: [
      {
        name: "Madrid",
        lat: 40.4168,
        lon: -3.7038,
      },
      {
        name: "Barcelona",
        lat: 41.3851,
        lon: 2.1734,
      },
      {
        name: "Seville",
        lat: 37.3891,
        lon: -5.9845,
      },
      {
        name: "Valencia",
        lat: 39.4699,
        lon: -0.3763,
      },
      {
        name: "Bilbao",
        lat: 43.263,
        lon: -2.935,
      },
    ],
    NL: [
      {
        name: "Amsterdam",
        lat: 52.3676,
        lon: 4.9041,
      },
      {
        name: "Rotterdam",
        lat: 51.9244,
        lon: 4.4777,
      },
      {
        name: "The Hague",
        lat: 52.0705,
        lon: 4.3007,
      },
      {
        name: "Utrecht",
        lat: 52.0907,
        lon: 5.1214,
      },
    ],
    PT: [
      {
        name: "Lisbon",
        lat: 38.7223,
        lon: -9.1393,
      },
      {
        name: "Porto",
        lat: 41.1579,
        lon: -8.6291,
      },
      {
        name: "Faro",
        lat: 37.0194,
        lon: -7.9322,
      },
    ],
    AT: [
      {
        name: "Vienna",
        lat: 48.2082,
        lon: 16.3738,
      },
      {
        name: "Salzburg",
        lat: 47.8095,
        lon: 13.055,
      },
      {
        name: "Innsbruck",
        lat: 47.2692,
        lon: 11.4041,
      },
    ],
    CH: [
      {
        name: "Zurich",
        lat: 47.3769,
        lon: 8.5417,
      },
      {
        name: "Geneva",
        lat: 46.2044,
        lon: 6.1432,
      },
      {
        name: "Bern",
        lat: 46.948,
        lon: 7.4474,
      },
    ],
    BE: [
      {
        name: "Brussels",
        lat: 50.8503,
        lon: 4.3517,
      },
      {
        name: "Antwerp",
        lat: 51.2194,
        lon: 4.4025,
      },
      {
        name: "Bruges",
        lat: 51.2093,
        lon: 3.2247,
      },
    ],
    SE: [
      {
        name: "Stockholm",
        lat: 59.3293,
        lon: 18.0686,
      },
      {
        name: "Gothenburg",
        lat: 57.7089,
        lon: 11.9746,
      },
      {
        name: "Malmo",
        lat: 55.6059,
        lon: 13.0007,
      },
    ],
    NO: [
      {
        name: "Oslo",
        lat: 59.9139,
        lon: 10.7522,
      },
      {
        name: "Bergen",
        lat: 60.3913,
        lon: 5.3221,
      },
    ],
    DK: [
      {
        name: "Copenhagen",
        lat: 55.6761,
        lon: 12.5683,
      },
      {
        name: "Aarhus",
        lat: 56.1629,
        lon: 10.2039,
      },
    ],
    PL: [
      {
        name: "Warsaw",
        lat: 52.2297,
        lon: 21.0122,
      },
      {
        name: "Krakow",
        lat: 50.0647,
        lon: 19.945,
      },
      {
        name: "Gdansk",
        lat: 54.352,
        lon: 18.6466,
      },
    ],
    CZ: [
      {
        name: "Prague",
        lat: 50.0755,
        lon: 14.4378,
      },
      {
        name: "Brno",
        lat: 49.1951,
        lon: 16.6068,
      },
    ],
    GR: [
      {
        name: "Athens",
        lat: 37.9838,
        lon: 23.7275,
      },
      {
        name: "Thessaloniki",
        lat: 40.6401,
        lon: 22.9444,
      },
    ],
    JP: [
      {
        name: "Tokyo",
        lat: 35.6762,
        lon: 139.6503,
      },
      {
        name: "Osaka",
        lat: 34.6937,
        lon: 135.5023,
      },
      {
        name: "Kyoto",
        lat: 35.0116,
        lon: 135.7681,
      },
    ],
    AU: [
      {
        name: "Sydney",
        lat: -33.8688,
        lon: 151.2093,
      },
      {
        name: "Melbourne",
        lat: -37.8136,
        lon: 144.9631,
      },
      {
        name: "Brisbane",
        lat: -27.4698,
        lon: 153.0251,
      },
    ],
    CA: [
      {
        name: "Toronto",
        lat: 43.6532,
        lon: -79.3832,
      },
      {
        name: "Vancouver",
        lat: 49.2827,
        lon: -123.1207,
      },
      {
        name: "Montreal",
        lat: 45.5017,
        lon: -73.5673,
      },
    ],
    BR: [
      {
        name: "São Paulo",
        lat: -23.5505,
        lon: -46.6333,
      },
      {
        name: "Rio de Janeiro",
        lat: -22.9068,
        lon: -43.1729,
      },
    ],
    MX: [
      {
        name: "Mexico City",
        lat: 19.4326,
        lon: -99.1332,
      },
      {
        name: "Cancun",
        lat: 21.1619,
        lon: -86.8515,
      },
    ],
    EG: [
      {
        name: "Cairo",
        lat: 30.0444,
        lon: 31.2357,
      },
      {
        name: "Alexandria",
        lat: 31.2001,
        lon: 29.9187,
      },
    ],
    IE: [
      {
        name: "Dublin",
        lat: 53.3498,
        lon: -6.2603,
      },
      {
        name: "Cork",
        lat: 51.8985,
        lon: -8.4756,
      },
    ],
    FI: [
      {
        name: "Helsinki",
        lat: 60.1699,
        lon: 24.9384,
      },
    ],
  }
//   -------------------------------------------------------
// CURRENT DATE & TIME
//   -------------------------------------------------------
let currentDateTime = document.getElementById("current-datetime");

function updateDateTime() {

    let now = new Date();

    let dateTime = now.toLocaleString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });

    currentDateTime.textContent = dateTime;
}
updateDateTime();
setInterval(updateDateTime, 60000);

//-----------------------------------------------------------
// DASHBOARD API
//-----------------------------------------------------------
// countrySelect
let countrySelect = document.getElementById("global-country");
let citySelect = document.getElementById("global-city");
let countriesList = [];
let countryCard = document.getElementById("selected-destination");
let yearSelect = document.getElementById("global-year");
countryCard.classList.add("d-none");
getCountries();

async function getCountries() {
  let response = await fetch("https://date.nager.at/api/v3/AvailableCountries");
  countriesList = await response.json();
  displayCountries();
}
// displayCountries
function displayCountries() {
  let cartona = `<option selected disabled value="">Select Country</option>`;
  for (let i = 0; i < countriesList.length; i++) {
    cartona += `
             <option value="${countriesList[i].countryCode}">
             ${countriesList[i].name} - ${countriesList[i].countryCode}</option>
        `;
  }
  countrySelect.innerHTML = cartona;
}
// displaySelectedCountry
countrySelect.addEventListener("change", function () {
  displaySelectedCountry();
  displayCities();
});

function displaySelectedCountry() {
  countryCard.classList.remove("d-none");
  let cartona = `
    <div class="selected-flag">
                    <img id="selected-country-flag" src="https://flagcdn.com/w40/${countrySelect.value.toLowerCase()}.png" alt="Egypt"  />
                  </div>
                  <div class="selected-info">
                    <span
                      class="selected-country-name"
                      id="selected-country-name"
                      >${countrySelect.options[countrySelect.selectedIndex].text}</span
                    >
                    <span class="selected-city-name" id="selected-city-name"
                      >• ${citySelect.value}</span
                    >
                  </div>
                  <button class="clear-selection-btn" id="clear-selection-btn">
                    <i class="fa-solid fa-xmark"></i>
                  </button>
                  `;
  countryCard.innerHTML = cartona;
}

function displayCities() {
  let cities = countryCities[countrySelect.value];

  if (!cities) {
    citySelect.innerHTML = `
            <option selected disabled>
                No Cities Available
            </option>
        `;

    return;
  }

  let cartona = `<option selected disabled value="">Select City</option>`;

  for (let i = 0; i < cities.length; i++) {
    cartona += `
            <option value="${cities[i].name}">
                ${cities[i].name}
            </option>
        `;
  }

  citySelect.innerHTML = cartona;
}

citySelect.addEventListener("change", function () {
  displaySelectedCountry();
});

let explore = document.getElementById("global-search-btn");
explore.addEventListener("click", function () {
  getHolidays();
  getEvents();
  getWeather();
  getLongWeekends();
  getSunTimes();
  getLatestRates()
  getCurrency();
});

// -------------------------------------------------------------------------
// HOLIDAYS API
// -------------------------------------------------------------------------

let holidays = [];
async function getHolidays() {
  let countryCode = countrySelect.value;
  let year = yearSelect.value;

  let response = await fetch(
    `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`,
  );
  holidays = await response.json();

  displayHolidays();
}

let holidaysContainer = document.getElementById("holidays-container");
function displayHolidays() {
  let cartona = "";
  for (let i = 0; i < holidays.length; i++) {
    let holidayDate = new Date(holidays[i].date);
    let day = holidayDate.getDate();
    let month = holidayDate.toLocaleString("en-US", { month: "short" });
    let weekDay = holidayDate.toLocaleString("en-US", { weekday: "long" });

    cartona += `
        <div class="col-4">
                      <div class="holiday-card">
                        <div class="holiday-card-header">
                          <div class="holiday-date-box">
                            <span class="day">${day}</span>
                            <span class="month">${month}</span>
                          </div>
                          <button class="holiday-action-btn">
                            <i class="fa-regular fa-heart"></i>
                          </button>
                        </div>
                        <h3>${holidays[i].name}</h3>
                        <p class="holiday-name">${holidays[i].name}</p>
                        <div class="holiday-card-footer">
                          <span class="holiday-day-badge"
                            ><i class="fa-regular fa-calendar"></i
                            >${weekDay}</span
                          >
                          <span class="holiday-type-badge">${holidays[i].types[0]}</span>
                        </div>
                      </div>
                  </div>
        `;
  }
  holidaysContainer.innerHTML = cartona;
  //   holidaysContainer.style.background = "red";
}

// ----------------------------------------------------------------------
// EVENTS API
// ----------------------------------------------------------------------
let events = [];
async function getEvents() {
    try{

        let response = await fetch(
            `https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&city=${citySelect.value}&countryCode=${countrySelect.value}&size=20`,
        );
        let data = await response.json();
        
        if (!data._embedded) {
            eventsContainer.innerHTML = "<h2>No Events Found</h2>";
            return;
        }
        events = data._embedded.events;
        displayEvents();
    }
    catch(error){
        console.log(error);
        eventsContainer.innerHTML = "<h2>Something went wrong!</h2>";
    }
}
    
    let eventsContainer = document.getElementById("events-container");
    function displayEvents() {
        let cartona = "";
  for (let i = 0; i < events.length; i++) {
    
    let eventDate = new Date(events[i].dates.start.localDate);
    let time = events[i].dates.start.localTime;
    let day = eventDate.getDate();
    let month = eventDate.toLocaleString("en-US", {
      month: "short",
    });
    let location = events[i]._embedded.venues[0].name;
    let city = events[i]._embedded.venues[0].city.name;

    cartona += `
        <div class="col-4">
                    <div class="event-card">
                      <div class="event-card-image">
                        <img
                          src="${events[i].images[0].url}"
                          alt="${events[i].name}"
                        />
                        <span class="event-card-category">${events[i].classifications[0].segment.name}</span>
                        <button class="event-card-save">
                          <i class="fa-regular fa-heart"></i>
                        </button>
                      </div>
                      <div class="event-card-body">
                        <h3>${events[i].name}</h3>
                        <div class="event-card-info">
                          <div>
                            <i class="fa-regular fa-calendar"></i>${day} ${month}, ${yearSelect.value} ${time}
                          </div>
                          <div>
                            <i class="fa-solid fa-location-dot"></i>${location}, ${city}
                          </div>
                        </div>
                        <div class="event-card-footer">
                          <button class="btn-event">
                            <i class="fa-regular fa-heart"></i> Save
                          </button>
                          <a href="${events[i].url}" target= "_blank" class="btn-buy-ticket"
                            ><i class="fa-solid fa-ticket"></i> Buy Tickets</a
                          >
                        </div>
                      </div>
                    </div>
                  </div>
        `;
  }
  eventsContainer.innerHTML = cartona;
}

// -----------------------------------------------------------------
    // WEATHER API
// -----------------------------------------------------------------
let weather = {};
const weatherCodes = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Fog",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Heavy drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  71: "Snow",
  80: "Rain showers",
  95: "Thunderstorm",
};
const weatherIcons = {
  0: "fa-solid fa-sun",
  1: "fa-solid fa-sun",
  2: "fa-solid fa-cloud-sun",
  3: "fa-solid fa-cloud",

  45: "fa-solid fa-smog",
  48: "fa-solid fa-smog",

  51: "fa-solid fa-cloud-rain",
  53: "fa-solid fa-cloud-rain",
  55: "fa-solid fa-cloud-rain",

  61: "fa-solid fa-cloud-showers-heavy",
  63: "fa-solid fa-cloud-showers-heavy",
  65: "fa-solid fa-cloud-showers-heavy",

  71: "fa-solid fa-snowflake",
  73: "fa-solid fa-snowflake",
  75: "fa-solid fa-snowflake",
  77: "fa-solid fa-snowflake",

  80: "fa-solid fa-cloud-rain",
  81: "fa-solid fa-cloud-rain",
  82: "fa-solid fa-cloud-rain",

  95: "fa-solid fa-bolt",
  96: "fa-solid fa-bolt",
  99: "fa-solid fa-bolt",
};
const weatherClasses = {
  0: "weather-sunny",     // Clear sky
  1: "weather-sunny",     // Mainly clear
  2: "weather-cloudy",    // Partly cloudy
  3: "weather-cloudy",    // Overcast

  45: "weather-foggy",    // Fog
  48: "weather-foggy",

  51: "weather-rainy",    // Light drizzle
  53: "weather-rainy",
  55: "weather-rainy",

  61: "weather-rainy",    // Light rain
  63: "weather-rainy",
  65: "weather-rainy",

  71: "weather-snowy",    // Snow
  73: "weather-snowy",
  75: "weather-snowy",
  77: "weather-snowy",

  80: "weather-rainy",    // Rain showers
  81: "weather-rainy",
  82: "weather-rainy",

  95: "weather-stormy",   // Thunderstorm
  96: "weather-stormy",
  99: "weather-stormy",
};
async function getWeather() {

    let selectedCity = countryCities[countrySelect.value].find(function(city){
        return city.name == citySelect.value;
    });

    let response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.lat}&longitude=${selectedCity.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto`)
    weather = await response.json();

    displayWeather();
}

function displayWeather() {
    let currentWeatherContainer = document.getElementById("current-weather");
    let weatherDetailsContainer = document.getElementById("weather-details");
    let current = weather.current;
    let daily = weather.daily;
    let hourly = weather.hourly;

    function displayCurrentWeather() {

    let date = new Date(current.time);

    let fullDate = date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });

    let cartona = `
    <div class="weather-hero-card ${weatherClasses[current.weather_code] || 'weather-default'}">
                   <div class="weather-location">
                     <i class="fa-solid fa-location-dot"></i>
                     <span>${citySelect.value}</span>
                     <span class="weather-time">${fullDate}</span>
                   </div>
                   <div class="weather-hero-main">
                     <div class="weather-hero-left">
                       <div class="weather-hero-icon">
                         <i class="${weatherIcons[current.weather_code] || 'fa-solid fa-cloud'}"></i>
                       </div>
                       <div class="weather-hero-temp">
                         <span class="temp-value">${current.temperature_2m}</span>
                         <span class="temp-unit">°C</span>
                       </div>
                     </div>
                     <div class="weather-hero-right">
                       <div class="weather-condition">${weatherCodes[current.weather_code]}</div>
                       <div class="weather-feels">Feels like ${current.apparent_temperature}°C</div>
                       <div class="weather-high-low">
                         <span class="high"
                           ><i class="fa-solid fa-arrow-up"></i>${daily.temperature_2m_max[0]}°</span
                         >
                         <span class="low"
                           ><i class="fa-solid fa-arrow-down"></i> ${daily.temperature_2m_min[0]}°</span
                         >
                       </div>
                     </div>
                   </div>
                 </div>
                 `
    currentWeatherContainer.innerHTML = cartona;
}
    function displayWeatherDetails() {
        let cartona = `
                   <div class="weather-detail-card">
                     <div class="detail-icon humidity">
                       <i class="fa-solid fa-droplet"></i>
                     </div>
                     <div class="detail-info">
                       <span class="detail-label">Humidity</span>
                       <span class="detail-value">${current.relative_humidity_2m}%</span>
                     </div>
                   </div>
                   <div class="weather-detail-card">
                     <div class="detail-icon wind">
                       <i class="fa-solid fa-wind"></i>
                     </div>
                     <div class="detail-info">
                       <span class="detail-label">Wind</span>
                       <span class="detail-value"> ${current.wind_speed_10m} km/h</span>
                     </div>
                   </div>
                   <div class="weather-detail-card">
                     <div class="detail-icon uv">
                       <i class="fa-solid fa-sun"></i>
                     </div>
                     <div class="detail-info">
                       <span class="detail-label">UV Index</span>
                       <span class="detail-value">${current.uv_index}</span>
                     </div>
                   </div>
                   <div class="weather-detail-card">
                     <div class="detail-icon precip">
                       <i class="fa-solid fa-cloud-rain"></i>
                     </div>
                     <div class="detail-info">
                       <span class="detail-label">Precipitation</span>
                       <span class="detail-value">${daily.precipitation_probability_max[0]}%</span>
                     </div>
                   </div>
        `
        weatherDetailsContainer.innerHTML = cartona;
    }
    function displayHourlyWeather() {

    let cartona = `
        <div class="weather-section">

            <h3 class="weather-section-title">
                <i class="fa-solid fa-clock"></i>
                Hourly Forecast
            </h3>

            <div class="hourly-scroll">
    `;

    for (let i = 0; i < 8; i++) {

        let time = new Date(hourly.time[i]);

        let hour = time.toLocaleTimeString("en-US", {
            hour: "numeric",
            hour12: true,
        });

        cartona += `
            <div class="hourly-item ${i == 0 ? "now" : ""}">

                <span class="hourly-time">
                    ${i == 0 ? "Now" : hour}
                </span>

                <div class="hourly-icon">
                    <i class="${weatherIcons[hourly.weather_code[i]] || "fa-solid fa-cloud"}"></i>
                </div>

                <span class="hourly-temp">
                    ${Math.round(hourly.temperature_2m[i])}°
                </span>

            </div>
        `;
    }

    cartona += `
            </div>
        </div>
    `;

    document.getElementById("hourly-weather").innerHTML = cartona;
}
    function displayDailyWeather() {

    let daily = weather.daily;

    let cartona = `
        <div class="weather-section">

            <h3 class="weather-section-title">
                <i class="fa-solid fa-calendar-week"></i>
                7-Day Forecast
            </h3>

            <div class="forecast-list">
    `;

    for (let i = 0; i < 7; i++) {

        let date = new Date(daily.time[i]);

        let dayName = date.toLocaleDateString("en-US", {
            weekday: "short",
        });

        let dayDate = date.toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
        });

        cartona += `
            <div class="forecast-day ${i == 0 ? "today" : ""}">

                <div class="forecast-day-name">

                    <span class="day-label">
                        ${i == 0 ? "Today" : dayName}
                    </span>

                    <span class="day-date">
                        ${dayDate}
                    </span>

                </div>

                <div class="forecast-icon">
                    <i class="${weatherIcons[daily.weather_code[i]] || "fa-solid fa-cloud"}"></i>
                </div>

                <div class="forecast-temps">

                    <span class="temp-max">
                        ${Math.round(daily.temperature_2m_max[i])}°
                    </span>

                    <span class="temp-min">
                        ${Math.round(daily.temperature_2m_min[i])}°
                    </span>

                </div>

                <div class="forecast-precip">

                    ${
                        daily.precipitation_probability_max[i] > 0
                            ? `<i class="fa-solid fa-droplet"></i>
                               <span>${daily.precipitation_probability_max[i]}%</span>`
                            : ""
                    }

                </div>

            </div>
        `;
    }

    cartona += `
            </div>
        </div>
    `;

    document.getElementById("daily-weather").innerHTML = cartona;
}
    displayCurrentWeather()
    displayWeatherDetails()
    displayHourlyWeather()
    displayDailyWeather()
}
// -------------------------------------------------------------------
// LONG WEEKENDS API  
// -------------------------------------------------------------------
let longWeekends = [];

async function getLongWeekends() {
    let response = await fetch(
        `https://date.nager.at/api/v3/LongWeekend/${yearSelect.value}/${countrySelect.value}`
    );

    longWeekends = await response.json();
    displayLongWeekends();
}

let lwContainer = document.getElementById("lw-content");
function displayLongWeekends() {

    let cartona = "";

    for (let i = 0; i < longWeekends.length; i++) {

        let weekend = longWeekends[i];

        let startDate = new Date(weekend.startDate);
        let endDate = new Date(weekend.endDate);

        let startMonth = startDate.toLocaleString("en-US", {
            month: "short",
        });

        let endMonth = endDate.toLocaleString("en-US", {
            month: "short",
        });

        let startDay = startDate.getDate();
        let endDay = endDate.getDate();

        cartona += `
        <div class="lw-card">

            <div class="lw-card-header">

                <span class="lw-badge">
                    <i class="fa-solid fa-calendar-days"></i>
                    ${weekend.dayCount} Days
                </span>

                <button class="holiday-action-btn">
                    <i class="fa-regular fa-heart"></i>
                </button>

            </div>

            <h3>Long Weekend #${i + 1}</h3>

            <div class="lw-dates">
                <i class="fa-regular fa-calendar"></i>
                ${startMonth} ${startDay} -
                ${endMonth} ${endDay},
                ${startDate.getFullYear()}
            </div>

            <div class="lw-info-box ${weekend.needBridgeDay ? "warning" : "success"}">

                <i class="fa-solid ${weekend.needBridgeDay ? "fa-circle-exclamation" : "fa-check-circle"}"></i>

                ${weekend.needBridgeDay ? "Take one bridge day off" : "No extra days off needed!"}

            </div>

            <div class="lw-days-visual">
        `;

        let currentDate = new Date(startDate);

        while (currentDate <= endDate) {

            let dayName = currentDate.toLocaleString("en-US", {
                weekday: "short",
            });

            let dayNumber = currentDate.getDate();

            let dayClass = "";

            if (currentDate.getDay() == 5 || currentDate.getDay() == 6) {
                dayClass = "weekend";
            }

            cartona += `
                <div class="lw-day ${dayClass}">

                    <span class="name">${dayName}</span>

                    <span class="num">${dayNumber}</span>

                </div>
            `;

            let nextDay = currentDate.getDate() + 1;
            currentDate.setDate(nextDay);
        }

        cartona += `
            </div>

        </div>
        `;
    }

    lwContainer.innerHTML = cartona;
}

// -------------------------------------------------
// SUN TIMES API
// -------------------------------------------------

let sunTimes = {};

async function getSunTimes() {

    let selectedCity = countryCities[countrySelect.value].find(function(city){

        return city.name == citySelect.value;

    });

    let today = new Date();

    let date = today.toISOString().split("T")[0];

    let response = await fetch(
        `https://api.sunrise-sunset.org/json?lat=${selectedCity.lat}&lng=${selectedCity.lon}&date=${date}&formatted=0`
    );
    sunTimes = await response.json();
    console.log(sunTimes);//////////////////////////////////
    displaySunTimes();

}

function displaySunTimes() {
console.log("displaySunTimes");
    let results = sunTimes.results;

    let sunContainer = document.getElementById("sun-times-content");
console.log(document.getElementById("sun-times-content"));
    let sunrise = new Date(results.sunrise).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
    });

    let sunset = new Date(results.sunset).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
    });

    let solarNoon = new Date(results.solar_noon).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
    });

    let dawn = new Date(results.civil_twilight_begin).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
    });

    let dusk = new Date(results.civil_twilight_end).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
    });

    let dayHours = Math.floor(results.day_length / 3600);
    let dayMinutes = Math.floor((results.day_length % 3600) / 60);

    let nightLength = 86400 - results.day_length;

    let nightHours = Math.floor(nightLength / 3600);
    let nightMinutes = Math.floor((nightLength % 3600) / 60);

    let percentage = ((results.day_length / 86400) * 100).toFixed(1);

    let today = new Date();

    let fullDate = today.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    });

    let dayName = today.toLocaleDateString("en-US", {
        weekday: "long",
    });

    let cartona = `
    
    <div class="sun-main-card">

        <div class="sun-main-header">

            <div class="sun-location">
                <h2>
                    <i class="fa-solid fa-location-dot"></i>
                    ${citySelect.value}
                </h2>

                <p>Sun times for your selected location</p>
            </div>

            <div class="sun-date-display">
                <div class="date">${fullDate}</div>
                <div class="day">${dayName}</div>
            </div>

        </div>

        <div class="sun-times-grid">

            <div class="sun-time-card dawn">
                <div class="icon">
                    <i class="fa-solid fa-moon"></i>
                </div>
                <div class="label">Dawn</div>
                <div class="time">${dawn}</div>
                <div class="sub-label">Civil Twilight</div>
            </div>

            <div class="sun-time-card sunrise">
                <div class="icon">
                    <i class="fa-solid fa-sun"></i>
                </div>
                <div class="label">Sunrise</div>
                <div class="time">${sunrise}</div>
                <div class="sub-label">Golden Hour Start</div>
            </div>

            <div class="sun-time-card noon">
                <div class="icon">
                    <i class="fa-solid fa-sun"></i>
                </div>
                <div class="label">Solar Noon</div>
                <div class="time">${solarNoon}</div>
                <div class="sub-label">Sun at Highest</div>
            </div>

            <div class="sun-time-card sunset">
                <div class="icon">
                    <i class="fa-solid fa-sun"></i>
                </div>
                <div class="label">Sunset</div>
                <div class="time">${sunset}</div>
                <div class="sub-label">Golden Hour End</div>
            </div>

            <div class="sun-time-card dusk">
                <div class="icon">
                    <i class="fa-solid fa-moon"></i>
                </div>
                <div class="label">Dusk</div>
                <div class="time">${dusk}</div>
                <div class="sub-label">Civil Twilight</div>
            </div>

            <div class="sun-time-card daylight">
                <div class="icon">
                    <i class="fa-solid fa-hourglass-half"></i>
                </div>
                <div class="label">Day Length</div>
                <div class="time">${dayHours}h ${dayMinutes}m</div>
                <div class="sub-label">Total Daylight</div>
            </div>

        </div>

    </div>

    <div class="day-length-card">

        <h3>
            <i class="fa-solid fa-chart-pie"></i>
            Daylight Distribution
        </h3>

        <div class="day-progress">

            <div class="day-progress-bar">

                <div class="day-progress-fill" style="width:${percentage}%"></div>

            </div>

        </div>

        <div class="day-length-stats">

            <div class="day-stat">
                <div class="value">${dayHours}h ${dayMinutes}m</div>
                <div class="label">Daylight</div>
            </div>

            <div class="day-stat">
                <div class="value">${percentage}%</div>
                <div class="label">of 24 Hours</div>
            </div>

            <div class="day-stat">
                <div class="value">${nightHours}h ${nightMinutes}m</div>
                <div class="label">Darkness</div>
            </div>

        </div>

    </div>

    `;

    sunContainer.innerHTML = cartona;

}

// -------------------------------------------------------
// CURRENCY API
// -------------------------------------------------------

let latestRates = {};
let currency = {};

let currencyNames = {
  USD: "US Dollar",
  EUR: "Euro",
  GBP: "British Pound",
  EGP: "Egyptian Pound",
  AED: "UAE Dirham",
  SAR: "Saudi Riyal",
  JPY: "Japanese Yen",
  CAD: "Canadian Dollar",
  INR: "Indian Rupee",
  AUD: "Australian Dollar",
  CHF: "Swiss Franc",
  CNY: "Chinese Yuan",
  KWD: "Kuwaiti Dinar",
  BHD: "Bahraini Dinar",
  OMR: "Omani Rial",
  QAR: "Qatari Riyal",
  JOD: "Jordanian Dinar",
  MAD: "Moroccan Dirham",
  TRY: "Turkish Lira",
};

function getCurrencyElements() {
  return {
    amount: document.getElementById("currency-amount"),
    from: document.getElementById("currency-from"),
    to: document.getElementById("currency-to"),
  };
}

//------------------------------------------------------------
// Latest Rates
//------------------------------------------------------------

async function getLatestRates() {

  let { from } = getCurrencyElements();

  let base = from ? from.value : "USD";

  let response = await fetch(
    `https://v6.exchangerate-api.com/v6/805842951e5953ad31497176/latest/${base}`
  );

  latestRates = await response.json();

  if (latestRates.result == "success") {
    displayPopularCurrencies();
  }

}

//------------------------------------------------------------
// Popular Currencies
//------------------------------------------------------------

function displayPopularCurrencies() {

  let container = document.getElementById("popular-currencies");

  let cartona = "";

  for (let code in currencyNames) {

    if (!latestRates.conversion_rates[code]) continue;

    cartona += `
      <div class="popular-currency-card">

        <img
          src="https://flagcdn.com/w40/${code.slice(0,2).toLowerCase()}.png"
          class="flag"
          alt="${code}"
        >

        <div class="info">
          <div class="code">${code}</div>
          <div class="name">${currencyNames[code]}</div>
        </div>

        <div class="rate">
          ${latestRates.conversion_rates[code].toFixed(4)}
        </div>

      </div>
    `;
  }

  container.innerHTML = cartona;

}
//------------------------------------------------------------
// Pair Conversion
//------------------------------------------------------------

async function getCurrency() {

    let { amount, from, to } = getCurrencyElements();

    let response = await fetch(
        `https://v6.exchangerate-api.com/v6/805842951e5953ad31497176/pair/${from.value}/${to.value}/${amount.value}`
    );

    currency = await response.json();

    if (currency.result == "success") {

        displayConversion();

    }
console.log("clicked");
}

//------------------------------------------------------------
// Display Conversion
//------------------------------------------------------------

function displayConversion() {

    let { amount, from, to } = getCurrencyElements();

    let container = document.getElementById("currency-converter");

    let amountValue = amount ? amount.value : 100;
    let fromValue = from ? from.value : "USD";
    let toValue = to ? to.value : "EGP";

    container.innerHTML = `

<div class="currency-converter-card">

    <div class="currency-form">

        <div class="currency-input-group">
            <label>Amount</label>

            <input
                type="number"
                id="currency-amount"
                class="currency-amount-input"
                value="${amountValue}"
                min="0"
            />

        </div>

        <div class="currency-selects">

            <div class="currency-select-group">

                <label>From</label>

                <select id="currency-from" class="form-select">

                    <option value="USD" ${fromValue=="USD"?"selected":""}>USD - US Dollar</option>
                    <option value="EUR" ${fromValue=="EUR"?"selected":""}>EUR - Euro</option>
                    <option value="GBP" ${fromValue=="GBP"?"selected":""}>GBP - British Pound</option>
                    <option value="EGP" ${fromValue=="EGP"?"selected":""}>EGP - Egyptian Pound</option>

                </select>

            </div>

            <div class="currency-swap-wrapper">

                <button class="currency-swap-btn" id="swap-currencies-btn">

                    <i class="fa-solid fa-arrow-right-arrow-left"></i>

                </button>

            </div>

            <div class="currency-select-group">

                <label>To</label>

                <select id="currency-to" class="form-select">

                    <option value="USD" ${toValue=="USD"?"selected":""}>USD - US Dollar</option>
                    <option value="EUR" ${toValue=="EUR"?"selected":""}>EUR - Euro</option>
                    <option value="GBP" ${toValue=="GBP"?"selected":""}>GBP - British Pound</option>
                    <option value="EGP" ${toValue=="EGP"?"selected":""}>EGP - Egyptian Pound</option>

                </select>

            </div>

        </div>

        <button class="btn-primary btn-lg" id="convert-btn">

            <i class="fa-solid fa-calculator"></i>

            Convert

        </button>

    </div>

    <div id="currency-result" class="currency-result">

        <div class="conversion-display">

            <div class="conversion-from">

                <span class="amount">

                    ${Number(amountValue).toFixed(2)}

                </span>

                <span class="currency-code">

                    ${currency.base_code || fromValue}

                </span>

            </div>

            <div class="conversion-equals">

                <i class="fa-solid fa-equals"></i>

            </div>

            <div class="conversion-to">

                <span class="amount">

                    ${currency.conversion_result
                        ? currency.conversion_result.toLocaleString(undefined,{
                            minimumFractionDigits:2,
                            maximumFractionDigits:2
                        })
                        : "3,090.00"}

                </span>

                <span class="currency-code">

                    ${currency.target_code || toValue}

                </span>

            </div>

        </div>

        <div class="exchange-rate-info">

            <p>

                1 ${currency.base_code || fromValue}
                =
                ${currency.conversion_rate
                    ? currency.conversion_rate.toFixed(4)
                    : "30.9050"}

                ${currency.target_code || toValue}

            </p>

            <small>Live Exchange Rate</small>

        </div>

    </div>

</div>

`;
let btn = document.getElementById("convert-btn");

btn.addEventListener("click", function () {

    console.log("button clicked");

    getCurrency();

});
}
displayConversion();