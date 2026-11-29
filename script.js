

const url = "https://geocoding-api.open-meteo.com/v1/search?name=Shreveport&count=1&latitude=32.52515&longitude=-93.75018";
const button = document.getElementById("check-btn");
const weatherArea = document.getElementById("weather");


async function getWeather() {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
}

button.addEventListener("click", getWeather);