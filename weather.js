async function getWeather() {

    const city = document.getElementById("city").value;

    const apiKey = "921640a20d453fc1c215af232d39e034";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        document.getElementById("weatherResult").innerHTML = `
            <h3>${data.name}</h3>
            <p> Temperature: ${data.main.temp} 0degC</p>
            <p> Humidity: ${data.main.humidity}%</p>
            <p>Condition: ${data.weather[0].main}</p>
         `;

    } catch (error) {

        document.getElementById("weatherResult").innerHTML =
        "City not found!";

    }
}