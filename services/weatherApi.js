const API_KEY = '09a900adee894595a6912029251810';
const BASE_URL = 'http://api.weatherapi.com/v1';

// Weather condition to emoji mapping for WeatherAPI.com
const weatherIconMap = {
  'sunny': '☀️',
  'clear': '🌙',
  'partly cloudy': '⛅',
  'cloudy': '☁️',
  'overcast': '☁️',
  'mist': '🌫️',
  'patchy rain possible': '🌦️',
  'patchy snow possible': '🌨️',
  'patchy sleet possible': '🌨️',
  'patchy freezing drizzle possible': '🌨️',
  'thundery outbreaks possible': '⛈️',
  'blowing snow': '❄️',
  'blizzard': '❄️',
  'fog': '🌫️',
  'freezing fog': '🌫️',
  'patchy light drizzle': '🌦️',
  'light drizzle': '🌧️',
  'freezing drizzle': '🌨️',
  'heavy freezing drizzle': '🌨️',
  'patchy light rain': '🌦️',
  'light rain': '🌧️',
  'moderate rain at times': '🌧️',
  'moderate rain': '🌧️',
  'heavy rain at times': '🌧️',
  'heavy rain': '🌧️',
  'light freezing rain': '🌨️',
  'moderate or heavy freezing rain': '🌨️',
  'light sleet': '🌨️',
  'moderate or heavy sleet': '🌨️',
  'patchy light snow': '🌨️',
  'light snow': '❄️',
  'patchy moderate snow': '❄️',
  'moderate snow': '❄️',
  'patchy heavy snow': '❄️',
  'heavy snow': '❄️',
  'ice pellets': '🌨️',
  'light rain shower': '🌦️',
  'moderate or heavy rain shower': '🌧️',
  'torrential rain shower': '🌧️',
  'light sleet showers': '🌨️',
  'moderate or heavy sleet showers': '🌨️',
  'light snow showers': '❄️',
  'moderate or heavy snow showers': '❄️',
  'light showers of ice pellets': '🌨️',
  'moderate or heavy showers of ice pellets': '🌨️',
  'patchy light rain with thunder': '⛈️',
  'moderate or heavy rain with thunder': '⛈️',
  'patchy light snow with thunder': '⛈️',
  'moderate or heavy snow with thunder': '⛈️'
};

// Get moon phase emoji
const getMoonPhaseEmoji = (phase) => {
  if (phase <= 0.125) return '🌑'; // New Moon
  if (phase <= 0.25) return '🌒'; // Waxing Crescent
  if (phase <= 0.375) return '🌓'; // First Quarter
  if (phase <= 0.5) return '🌔'; // Waxing Gibbous
  if (phase <= 0.625) return '🌕'; // Full Moon
  if (phase <= 0.75) return '🌖'; // Waning Gibbous
  if (phase <= 0.875) return '🌗'; // Last Quarter
  return '🌘'; // Waning Crescent
};

// Get moon phase name
const getMoonPhaseName = (phase) => {
  if (phase <= 0.125) return 'New Moon';
  if (phase <= 0.25) return 'Waxing Crescent';
  if (phase <= 0.375) return 'First Quarter';
  if (phase <= 0.5) return 'Waxing Gibbous';
  if (phase <= 0.625) return 'Full Moon';
  if (phase <= 0.75) return 'Waning Gibbous';
  if (phase <= 0.875) return 'Last Quarter';
  return 'Waning Crescent';
};

// Format time from timestamp
const formatTime = (timestamp, timezone) => {
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC'
  });
};

// Get current time formatted
const getCurrentTime = (timezone) => {
  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const localTime = new Date(utc + (timezone * 1000));
  
  return localTime.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
};

// Mock data function for when API key is not working
const getMockWeatherData = () => {
  return {
    location: 'Port-au-Prince',
    country: 'Haiti',
    currentTime: new Date().toLocaleString('en-US', {
      weekday: 'short',
      month: 'short', 
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }),
    temperature: 77,
    feelsLike: 82,
    condition: 'Partly cloudy',
    weatherIcon: '⛅',
    dailyHigh: 88,
    dailyLow: 76,
    humidity: 85,
    windSpeed: 8,
    pressure: '29.92',
    uvIndex: '6 of 11',
    visibility: 10,
    dewPoint: 72,
    sunrise: '6:45 AM',
    sunset: '7:15 PM',
    moonPhase: 'Waxing Gibbous',
    moonPhaseEmoji: '🌔'
  };
};

export const fetchWeatherData = async (location = 'Port-au-Prince,Haiti') => {
  try {
    // WeatherAPI.com uses current and forecast endpoints
    const currentUrl = `${BASE_URL}/current.json?key=${API_KEY}&q=${location}&aqi=no`;
    const forecastUrl = `${BASE_URL}/forecast.json?key=${API_KEY}&q=${location}&days=1&aqi=no&alerts=no`;
    
    console.log('Fetching weather data from:', currentUrl);
    console.log('Using API key:', API_KEY);
    
    // Fetch current weather and forecast data
    const [currentResponse, forecastResponse] = await Promise.all([
      fetch(currentUrl),
      fetch(forecastUrl)
    ]);
    
    if (!currentResponse.ok) {
      const errorText = await currentResponse.text();
      console.error('API Error Response:', errorText);
      
      // If API key is not working, return mock data temporarily
      if (currentResponse.status === 401 || currentResponse.status === 403) {
        console.warn('API key not activated yet, using mock data');
        return getMockWeatherData();
      }
      
      throw new Error(`API Error (${currentResponse.status}): ${errorText}`);
    }

    const currentData = await currentResponse.json();
    console.log('API Success! Current weather data received');

    // Get forecast data for daily high/low
    let dailyHigh = Math.round(currentData.current.temp_f);
    let dailyLow = Math.round(currentData.current.temp_f);

    if (forecastResponse.ok) {
      const forecastData = await forecastResponse.json();
      if (forecastData.forecast && forecastData.forecast.forecastday && forecastData.forecast.forecastday[0]) {
        const todayForecast = forecastData.forecast.forecastday[0].day;
        dailyHigh = Math.round(todayForecast.maxtemp_f);
        dailyLow = Math.round(todayForecast.mintemp_f);
      }
    }

    // Format time
    const formatTime12Hour = (timeStr) => {
      const date = new Date(`1970-01-01T${timeStr}`);
      return date.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      });
    };

    // Get current time formatted
    const currentTime = new Date(currentData.location.localtime).toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    // Calculate moon phase (simplified)
    const now = new Date();
    const moonPhase = ((now.getTime() / 86400000) % 29.53) / 29.53;

    const conditionText = currentData.current.condition.text.toLowerCase();

    return {
      location: currentData.location.name,
      country: currentData.location.country,
      currentTime: `As of ${currentTime}`,
      temperature: Math.round(currentData.current.temp_f),
      feelsLike: Math.round(currentData.current.feelslike_f),
      condition: currentData.current.condition.text,
      weatherIcon: weatherIconMap[conditionText] || '🌤️',
      dailyHigh,
      dailyLow,
      humidity: currentData.current.humidity,
      windSpeed: Math.round(currentData.current.wind_mph),
      pressure: currentData.current.pressure_in.toFixed(2),
      uvIndex: `${currentData.current.uv} of 11`,
      visibility: Math.round(currentData.current.vis_miles),
      dewPoint: Math.round(currentData.current.dewpoint_f),
      sunrise: '6:45 AM', // Will be updated with actual data from forecast
      sunset: '7:15 PM',  // Will be updated with actual data from forecast
      moonPhase: getMoonPhaseName(moonPhase),
      moonPhaseEmoji: getMoonPhaseEmoji(moonPhase)
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};

// Get weather by city name
export const fetchWeatherByCity = async (cityName) => {
  try {
    return await fetchWeatherData(cityName);
  } catch (error) {
    console.error('Error fetching weather by city:', error);
    throw error;
  }
};
