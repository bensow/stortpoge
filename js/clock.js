const MONTHS = [
	'January', 'February', 'March', 'April', 'May', 'June',
	'July', 'August', 'September', 'October', 'November', 'December'
];

function pad2(n) {
	return String(n).padStart(2, '0');
}

function updateClock() {
	const el = document.getElementById('date');
	if (!el) return;

	const now = new Date();
	const formatted =
		`${MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()} | ` +
		`${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;

	el.textContent = formatted;
	el.setAttribute('datetime', now.toISOString());
}

updateClock();
setInterval(updateClock, 1000);

// Auto-focus search on desktop pointers without popping up mobile keyboards.
if (window.matchMedia('(pointer: fine)').matches) {
	const searchInput = document.getElementById('q');
	if (searchInput) searchInput.focus();
}
