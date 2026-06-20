const apiKey = "b590bd1af214bf720753344c155999dd";

const greeting = document.getElementById("greeting");
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const loading = document.getElementById("loading");
const weatherCard = document.getElementById("weatherCard");

function setGreeting(){

    const hour = new Date().getHours();

    if(hour < 12){
        greeting.textContent = "Good Morning ☀️";
    }
    else if(hour < 18){
        greeting.textContent = "Good Afternoon 🌤️";
    }
    else{
        greeting.textContent = "Good Evening 🌙";
    }
}

setGreeting();

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        getWeather();
    }

});

async function getWeather(){

    const city = cityInput.value.trim();

    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    loading.style.display = "block";
    weatherCard.style.display = "none";

    try{

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if(!response.ok){
            throw new Error();
        }

        const data = await response.json();

        const weatherMain = data.weather[0].main;

        let icon = "🌤️";
        let background = "";

        if(weatherMain === "Clear"){
            icon = "☀️";
            background = "linear-gradient(135deg,#f6d365,#fda085)";
        }
        else if(weatherMain === "Clouds"){
            icon = "☁️";
            background = "linear-gradient(135deg,#bdc3c7,#2c3e50)";
        }
        else if(weatherMain === "Rain"){
            icon = "🌧️";
            background = "linear-gradient(135deg,#4facfe,#00f2fe)";
        }
        else if(weatherMain === "Thunderstorm"){
            icon = "⛈️";
            background = "linear-gradient(135deg,#373B44,#4286f4)";
        }
        else if(weatherMain === "Snow"){
            icon = "❄️";
            background = "linear-gradient(135deg,#E6DADA,#274046)";
        }

        document.body.style.background = background;

        document.getElementById("weatherIcon").textContent = icon;

        document.getElementById("cityName").textContent =
            data.name;

        document.getElementById("weatherDescription").textContent =
            "Condition: " + data.weather[0].description;

        document.getElementById("temperature").textContent =
            "🌡️ Temperature: " + data.main.temp + " °C";

        document.getElementById("humidity").textContent =
            "💧 Humidity: " + data.main.humidity + "%";

        document.getElementById("windSpeed").textContent =
            "💨 Wind Speed: " + data.wind.speed + " m/s";

        loading.style.display = "none";
        weatherCard.style.display = "block";

    }
    catch(error){

        loading.style.display = "none";

        weatherCard.style.display = "block";

        weatherCard.innerHTML = `
            <p class="error">
                Unable to fetch weather
            </p>
        `;
    }
}