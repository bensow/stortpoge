// Live spot prices via Coinbase public v2 API (CORS-enabled, no API key required)
const TICKER_CONFIG = {
	items: [
		{ pair: 'ETH-AUD', label: 'ETH/AUD', currency: 'AUD', locale: 'en-AU' },
		{ pair: 'BTC-AUD', label: 'BTC/AUD', currency: 'AUD', locale: 'en-AU' },
		{ pair: 'ETH-USD', label: 'ETH/USD', currency: 'USD', locale: 'en-US' }
	],
	cacheKey: 'stortpoge_ticker_v1',
	cacheTtlMs: 2 * 60 * 1000
};

function formatPrice(value, currency, locale) {
	return new Intl.NumberFormat(locale, {
		style: 'currency',
		currency,
		maximumFractionDigits: value >= 1000 ? 0 : 2
	}).format(value);
}

function renderTicker(entries) {
	const el = document.getElementById('ticker');
	if (!el) return;

	const parts = entries.map(
		(entry) => `${entry.label} ${formatPrice(entry.price, entry.currency, entry.locale)}`
	);

	el.textContent = parts.join(' | ');
}

function readTickerCache() {
	try {
		const raw = localStorage.getItem(TICKER_CONFIG.cacheKey);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (Date.now() - parsed.timestamp < TICKER_CONFIG.cacheTtlMs) {
			return parsed.entries;
		}
	} catch {
		// Ignore storage/parse errors (e.g. private browsing)
	}
	return null;
}

function writeTickerCache(entries) {
	try {
		localStorage.setItem(
			TICKER_CONFIG.cacheKey,
			JSON.stringify({ entries, timestamp: Date.now() })
		);
	} catch {
		// Ignore storage errors
	}
}

async function fetchPair(item) {
	const response = await fetch(`https://api.coinbase.com/v2/prices/${item.pair}/spot`);
	if (!response.ok) throw new Error(`HTTP ${response.status} for ${item.pair}`);
	const payload = await response.json();
	const price = Number(payload?.data?.amount);
	if (!Number.isFinite(price)) throw new Error(`Invalid price for ${item.pair}`);
	return {
		label: item.label,
		currency: item.currency,
		locale: item.locale,
		price
	};
}

async function loadTicker() {
	const cached = readTickerCache();
	if (cached) {
		renderTicker(cached);
		return;
	}

	const results = await Promise.allSettled(TICKER_CONFIG.items.map(fetchPair));
	const entries = results
		.filter((r) => r.status === 'fulfilled')
		.map((r) => r.value);

	if (entries.length === 0) return;

	writeTickerCache(entries);
	renderTicker(entries);
}

loadTicker();
