async function getWeather() {
  const city = document.getElementById("city").value;
  const apiKey = "64f5d25cdb034e163ce3a4f82fec79bb";

  const result = document.getElementById("result");
  const error = document.getElementById("error");

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    result.classList.add("loading");
    error.innerText = "";

    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      error.innerText = "City not found";
      result.classList.remove("loading");
      return;
    }

    document.getElementById("location").innerText = data.name;
    document.getElementById("temp").innerText = data.main.temp + "°C";
    document.getElementById("condition").innerText = data.weather[0].main;

    // 🌤 ICON
    const iconCode = data.weather[0].icon;
    document.getElementById("icon").src =
      `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    result.classList.remove("loading");

  } catch (err) {
    error.innerText = "Something went wrong";
    result.classList.remove("loading");
  }
}