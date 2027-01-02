import welcome from './images/welcome.jpg';
import worship from './images/worship.jpg';
import portrait from './images/worship-mobile.jpg';

export const photos = [
	{ src: worship, alt: 'Lovsång under en gudstjänst.' },
	{ src: portrait, alt: 'Församlingen samlas till lovsång.' },
	{ src: welcome, alt: 'Två personer välkomnar varandra med en kram.' }
];

export const events = [
	{ title: 'Gudstjänst', when: 'Varje söndag kl. 15:30', photo: photos[0] },
	{ title: 'Lovsångskväll', when: 'Lördag 19/10', photo: photos[1] },
	{ title: 'De heliga', when: 'Lördag 19/10', photo: photos[2] }
];

export const values = [
	{
		title: 'En kultur av tillbedjan',
		body: 'I allt vi gör strävar vi efter att vara en tillbedjande gemenskap.'
	},
	{
		title: 'Det övernaturliga är naturligt',
		body: 'Vi tror att Gud verkar genom vanliga troende för att förvandla liv och världen runt omkring oss på ett övernaturligt sätt.'
	},
	{
		title: 'Vi gör Jesu gärningar',
		body: 'Vi vill smutsa ner våra händer genom att göra rent praktiskt de saker som Jesus inspirerar oss att göra.'
	},
	{
		title: 'Det viktiga och uppenbara',
		body: 'Vi fokuserar på det grundläggande i tron för att skapa en fast grund.'
	},
	{
		title: 'Alla får vara med i matchen',
		body: 'Vi är ingen exklusiv klubb. Vi välkomnar alla att bli involverade och tror att varje individ har något att ge.'
	},
	{
		title: 'Utrusta de heliga',
		body: 'Att utrusta och undervisa om vad det innebär att följa Jesus och formas efter honom.'
	},
	{
		title: 'Kom som du är',
		body: 'Du är välkommen som du är men förbli inte som du är.'
	},
	{
		title: 'En del av något större',
		body: 'Vi ser oss själva som en liten del av Guds rikes gemenskap och vill både stödja och samverka med andra kristna församlingar i vårt område.'
	}
];

export const questions = [
	{
		question: 'När är det gudstjänst?',
		answer: 'Vi firar gudstjänst varje söndag kl. 15.30.'
	},
	{
		question: 'Var träffas ni?',
		answer: 'Vi ses i Kyrkan vid Vasaparken på Södra Promenaden 106 i Norrköping.'
	},
	{
		question: 'Kan jag komma om jag aldrig varit i en kyrka förut?',
		answer: 'Ja, du är varmt välkommen! Stanna gärna på fika efteråt om du vill lära känna oss.'
	}
];
