const BOOKMARK_GROUPS = [
	{
		title: 'Entertainment',
		links: [
			{ label: 'youtube', url: 'https://www.youtube.com' },
			{ label: 'reddit', url: 'https://www.reddit.com' },
			{ label: 'twitch', url: 'https://www.twitch.tv' },
			{ label: 'dribbble', url: 'https://dribbble.com' },
			{ label: 'prime', url: 'https://www.primevideo.com' }
		]
	},
	{
		title: 'Social',
		links: [
			{ label: 'whatsapp', url: 'https://web.whatsapp.com' },
			{ label: 'twitter', url: 'https://x.com/home' },
			{ label: 'facebook', url: 'https://www.facebook.com' },
			{ label: 'messenger', url: 'https://www.messenger.com' }
		]
	},
	{
		title: 'Misc',
		links: [
			{ label: 'maps', url: 'https://www.google.com/maps' },
			{ label: 'pushbullet', url: 'https://www.pushbullet.com' },
			{ label: 'makerworld', url: 'https://makerworld.com/en' },
			{ label: 'sheets', url: 'https://docs.google.com/spreadsheets/' },
			{ label: 'chatgpt', url: 'https://chatgpt.com' },
			{ label: 'home asst', url: 'http://homeassistant.local:8123' }
		]
	},
	{
		title: 'Shopping',
		links: [
			{ label: 'ozbargain', url: 'https://www.ozbargain.com.au' },
			{ label: 'amazon au', url: 'https://www.amazon.com.au' },
			{ label: 'ebay au', url: 'https://www.ebay.com.au' },
			{ label: 'camelcamelcamel', url: 'https://au.camelcamelcamel.com' }
		]
	}
];

function renderBookmarks() {
	const container = document.getElementById('links_container');
	if (!container) return;

	const fragment = document.createDocumentFragment();

	for (const group of BOOKMARK_GROUPS) {
		const section = document.createElement('section');
		section.className = 'link-group';

		const heading = document.createElement('h2');
		heading.className = 'subtitle';
		heading.textContent = group.title;
		section.appendChild(heading);

		const list = document.createElement('ul');
		for (const item of group.links) {
			const li = document.createElement('li');
			const a = document.createElement('a');
			a.href = item.url;
			a.textContent = item.label;
			li.appendChild(a);
			list.appendChild(li);
		}

		section.appendChild(list);
		fragment.appendChild(section);
	}

	container.replaceChildren(fragment);
}

renderBookmarks();
