// Sydney coordinates via Open-Meteo (no API key required, CORS-enabled)
const WEATHER_CONFIG = {
	city: 'Sydney',
	latitude: -33.8688,
	longitude: 151.2093,
	timezone: 'Australia/Sydney',
	cacheKey: 'stortpoge_weather_v1',
	cacheTtlMs: 10 * 60 * 1000
};

function getWeatherIcon(code, isDay) {
	if (code === 0) return isDay ? 'sun.svg' : 'night.svg';
	if (code === 1 || code === 2) return isDay ? 'sun-cloud.svg' : 'night-cloud.svg';
	if (code === 3) return 'broken-clouds.svg';
	if (code === 45 || code === 48) return 'mist.svg';
	if ((code >= 51 && code <= 57) || (code >= 80 && code <= 82)) return 'shower-rain.svg';
	if (code >= 61 && code <= 67) return 'rain.svg';
	if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow.svg';
	if (code >= 95 && code <= 99) return isDay ? 'sun-thunder.svg' : 'night-thunder.svg';
	return 'scattered-cloud.svg';
}

function renderWeather(temp, code, isDay) {
	const container = document.getElementById('weather');
	if (!container) return;

	const img = document.createElement('img');
	img.src = `assets/img/weather/${getWeatherIcon(code, isDay)}`;
	img.alt = '';
	img.className = 'weather-icon';

	const label = document.createElement('span');
	label.textContent = `${WEATHER_CONFIG.city} | ${Math.round(temp)} °C`;

	container.replaceChildren(img, label);
}

function readWeatherCache() {
	try {
		const raw = localStorage.getItem(WEATHER_CONFIG.cacheKey);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (Date.now() - parsed.timestamp < WEATHER_CONFIG.cacheTtlMs) {
			return parsed;
		}
	} catch {
		// Ignore storage/parse errors (e.g. private browsing)
	}
	return null;
}

function writeWeatherCache(data) {
	try {
		localStorage.setItem(
			WEATHER_CONFIG.cacheKey,
			JSON.stringify({ ...data, timestamp: Date.now() })
		);
	} catch {
		// Ignore storage quota errors
	}
}

async function loadWeather() {
	const cached = readWeatherCache();
	if (cached) {
		renderWeather(cached.temp, cached.code, cached.isDay);
		return;
	}

	const params = new URLSearchParams({
		latitude: String(WEATHER_CONFIG.latitude),
		longitude: String(WEATHER_CONFIG.longitude),
		current: 'temperature_2m,weather_code,is_day',
		timezone: WEATHER_CONFIG.timezone
	});

	try {
		const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
		if (!response.ok) throw new Error(`HTTP ${response.status}`);
		const data = await response.json();

		const temp = data.current?.temperature_2m;
		const code = data.current?.weather_code;
		const isDay = Boolean(data.current?.is_day);

		if (typeof temp !== 'number' || typeof code !== 'number') {
			throw new Error('Unexpected weather payload');
		}

		writeWeatherCache({ temp, code, isDay });
		renderWeather(temp, code, isDay);
	} catch {
		const container = document.getElementById('weather');
		if (container && !container.textContent) {
			container.textContent = `${WEATHER_CONFIG.city} | -- °C`;
		}
	}
}

loadWeather();
