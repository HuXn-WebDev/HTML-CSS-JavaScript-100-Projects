const API_KEY = "6a2b3ab7a9cd434d8cb100649261501";

function getWeather() {
  let location = document.getElementById("locationInput").value.trim();

  // empty check
  if (location === "") {
    alert("Please enter city, pincode, state or country");
    return;
  }

 
  if (location.startsWith("q=")) {
    location = location.slice(2).trim();
  }

  // ✅ India pincode detect (6 digits)
  if (/^[1-9][0-9]{5}$/.test(location)) {
    location = location + ",IN";
  }

  // pincode + country (226001 India lucknow)
  else if (/^[1-9][0-9]{5}\s+[a-zA-Z]+/.test(location)) {
    location = location.replace(/\s+/, ",");
  }

  const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(location)}&aqi=yes`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        alert("Location not found");
        return;
      }
      showWeather(data);
    })
    .catch(() => {
      alert("Network error");
    });
}

function showWeather(data) {
  document.getElementById("weatherCard").classList.remove("hidden");

  document.getElementById("city").innerText =
    `${data.location.name}, ${data.location.region}, ${data.location.country}`;

  document.getElementById("temperature").innerText =
    `${data.current.temp_c}°C`;

  document.getElementById("condition").innerText =
    data.current.condition.text;

  document.getElementById("weatherIcon").src =
    "https:" + data.current.condition.icon;

  changeBackground(data.current.condition.text);
}

function changeBackground(condition) {
  condition = condition.toLowerCase();

  if (condition.includes("sunny") || condition.includes("clear")) {
    document.body.style.background =
      "linear-gradient(to right, #fceabb, #f8b500)";
  } 
  else if (condition.includes("cloud")) {
    document.body.style.background =
      "linear-gradient(to right, #bdc3c7, #2c3e50)";
  } 
  else if (condition.includes("rain") || condition.includes("drizzle")) {
    document.body.style.background =
      "linear-gradient(to right, #4e54c8, #8f94fb)";
  } 
  else {
    document.body.style.background =
      "linear-gradient(to right, #74ebd5, #acb6e5)";
  }
}
