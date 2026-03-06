// Your OpenWeatherMap API Key
const API_KEY = "2378f849e1bb2e855df5cf03cb8defc5";  // Replace with your actual API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY&units=metric';

// Function to fetch weather data
function getWeather(city) {
    // Build the complete URL
    const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;
    
    // Make API call using Axios
    axios.get(url)
        .then(function(response) {
            console.log('Weather Data:', response.data); // Debugging
            displayWeather(response.data); // Show weather
        })
        .catch(function(error) {
            console.error('Error fetching weather:', error);
            document.getElementById('weather-display').innerHTML = 
                '<p class="loading">Could not fetch weather data. Please try again.</p>';
        });

}

// Function to display weather data
function displayWeather(data) {
    // Extract the data we need
    const cityName = data.name;
    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    
    // Create HTML to display
    const weatherHTML = `
        <div class="weather-info">
            <h2 class="city-name">${cityName}</h2>
            <img src="${iconUrl}" alt="${description}" class="weather-icon">
            <div class="temperature">${temperature}°C</div>
            <p class="description">${description}</p>
        </div>
    `;
    
    // Put it on the page
    document.getElementById('weather-display').innerHTML = weatherHTML;
     const city = document.getElementById("city-input").value.trim();
    if (city) {
        getWeather(city); // Fetch weather for entered city
    } else {
        document.getElementById('weather-display').innerHTML = 
            '<p class="loading">Please enter a city name.</p>';
    }

}

// Call the function when page loads
getWeather('London');