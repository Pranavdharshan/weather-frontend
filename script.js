const BACKEND_URL = "https://weather-backend-22zc.onrender.com";

const getBtn = document.getElementById('getBtn');
const cityInput = document.getElementById('city');
const card = document.getElementById('card');

getBtn.addEventListener('click', () => fetchWeather(cityInput.value.trim()));

cityInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') fetchWeather(cityInput.value.trim());
});

async function fetchWeather(city) {
  if (!city) { card.innerHTML = '<p>Enter a city name</p>'; return; }

  card.innerHTML = '<p>Loading…</p>';
  try {
    const res = await fetch(`${BACKEND_URL}/weather?city=${encodeURIComponent(city)}`);
    const data = await res.json();

    if (data.error) throw new Error(data.error);

    const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    card.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <img class="weather-icon" src="${iconUrl}" alt="${data.weather[0].description}">
      <p><strong>${Math.round(data.main.temp)}°C</strong> — ${data.weather[0].description}</p>
      <p>Feels like: ${Math.round(data.main.feels_like)}°C</p>
      <p>Humidity: ${data.main.humidity}% • Wind: ${data.wind.speed} m/s</p>
    `;
  } catch (err) {
    card.innerHTML = `<p>Error: ${err.message}</p>`;
  }
}
