




const apiKey = "aa6f7c7c4d042638d4d8fc25144b26e0";

function getWeather() {
    const city = document.getElementById("city").value;

    if (city === "") {
        document.getElementById("info").innerText = "Please enter a city name!";
        return;
    }

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod !== 200) {
                document.getElementById("info").innerText = "City not found!";
                return;
            }

            document.getElementById("info").innerText = "";
            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temp").innerText =
                `🌡️ Temperature: ${data.main.temp} °C`;
            document.getElementById("weather").innerText =
                `☁️ Weather: ${data.weather[0].description}`;
        })
        .catch(() => {
            document.getElementById("info").innerText = "Error fetching data!";
        });
}
