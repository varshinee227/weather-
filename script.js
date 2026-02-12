async function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    try {
        // Get latitude & longitude using Open-Meteo geocoding API
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
        );
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            document.getElementById("weatherResult").innerHTML = "❌ City not found";
            return;
        }

        const lat = geoData.results[0].latitude;
        const lon = geoData.results[0].longitude;

        // Get weather data
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
        );
        const weatherData = await weatherResponse.json();

        const temp = weatherData.current_weather.temperature;
        const wind = weatherData.current_weather.windspeed;

        document.getElementById("weatherResult").innerHTML = `
            🌍 City: ${city} <br>
            🌡 Temperature: ${temp}°C <br>
            💨 Wind Speed: ${wind} km/h
        `;

    } catch (error) {
        document.getElementById("weatherResult").innerHTML = "⚠ Error fetching data";
    }
}
