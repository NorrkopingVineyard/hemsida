<script lang="ts">
	import {
		ArrowLink, BodyText, Button, Heading, Hero, ImageAndText, Label, Lead, RoundedImage,
		TextSection, type SectionBackground
	} from '#lib';
	import ExampleBar from './ExampleBar.svelte';
	import welcome from './images/welcome.jpg';
	import worship from './images/worship.jpg';
	import portrait from './images/worship-mobile.jpg';
	import './showcase.css';

	let subtitle = $state(false);
	let details = $state(true);
	let action = $state(true);
	let textBackground = $state<SectionBackground>('cream');
	let imageBackground = $state<SectionBackground>('olive');
	let more = $state(false);
	let contact: HTMLDialogElement;

	const welcomePhoto = {
		src: welcome,
		alt: 'Två personer välkomnar varandra med en kram.',
		position: 'center 63%',
		mobilePosition: 'center 32%'
	};
	const contactAction = { label: 'Kontakta oss!', onclick: () => contact.showModal() };
</script>

<svelte:head>
	<title>Komponentdemo · Norrköping Vineyard</title>
</svelte:head>

<main id="demo">
	<div class="intro">
		<h1><span class="palette" aria-hidden="true"></span>Komponentdemo</h1>
		<a href="#byggstenar">Byggstenar <span aria-hidden="true">↓</span></a>
	</div>

	<section id="hero">
		<ExampleBar name="Hero" option="Underrubrik" bind:enabled={subtitle} />
		<Hero
			level={3}
			photo={{ src: worship, alt: 'Lovsång under en gudstjänst.', position: 'center bottom' }}
			mobileSrc={portrait}
			heading="Välkommen till Norrköping Vineyard"
			subtitle={subtitle ? 'En familjär äkta gemenskap som tillber Gud' : undefined}
		/>
	</section>

	<section id="text">
		<ExampleBar name="Text" option="Brödtext och länk"
			bind:enabled={details} bind:background={textBackground} />
		<TextSection
			background={textBackground}
			lead="Vi är en kyrka i Norrköping som längtar efter att Guds rike ska få göra skillnad i oss och i vår stad."
			body={details ? 'Vi är en kristen församling som är en del av Vineyardrörelsen i Sverige men också en del av Guds stora världsvida familj som tror på och följer Jesus!' : undefined}
			link={details ? { href: '#valkommen', label: 'Läs mer om oss här' } : undefined}
		/>
	</section>

	<section id="valkommen">
		<ExampleBar name="Bild och text" option="Fråga och knapp"
			bind:enabled={action} bind:background={imageBackground} />
		<ImageAndText
			background={imageBackground}
			level={3}
			photo={welcomePhoto}
			heading="Du är välkommen!"
			body="Vi är en kyrka i Norrköping med människor från olika kulturer och generationer. Hos oss är du välkommen oavsett om du har följt Jesus länge eller aldrig varit i en kyrka förut. Här finns det alltid plats för dig!"
			question={action ? 'Vill du veta mer eller har du frågor?' : undefined}
			action={action ? contactAction : undefined}
		/>
	</section>

	<section id="byggstenar">
		<h2>Byggstenar</h2>
		<div class="samples">
			<div>
				<h3>Rubrik</h3>
				<Heading level={4} text="Vår kyrka" />
			</div>
			<div>
				<h3>Ingress</h3>
				<Lead text="En gemenskap för alla" />
			</div>
			<div>
				<h3>Brödtext</h3>
				<BodyText text="Varje söndag ses vi i Kyrkan vid Vasaparken. Du är varmt välkommen att vara med!" />
			</div>
			<div>
				<h3>Etikett</h3>
				<Label text="Varje söndag kl. 15.30" />
			</div>
			<div>
				<h3>Primär knapp</h3>
				<Button label={more ? 'Visa mindre' : 'Visa mer'} onclick={() => more = !more}
					expanded={more} controls="mer" />
				<div id="mer" hidden={!more}>
					<BodyText text="Efter gudstjänsten finns det tid för fika och samtal." />
				</div>
			</div>
			<div class="on-olive">
				<h3>Ljus knapp</h3>
				<Button {...contactAction} variant="light" />
			</div>
			<div>
				<h3>Bild med rundade hörn</h3>
				<div class="image-example">
					<RoundedImage photo={{ ...welcomePhoto, position: 'center 32%' }} />
				</div>
			</div>
			<div>
				<h3>Pillänk</h3>
				<ArrowLink href="#demo" label="Tillbaka till toppen" />
			</div>
		</div>
	</section>
</main>

<dialog bind:this={contact} aria-labelledby="contact-title">
	<h2 id="contact-title">Kontakta oss</h2>
	<BodyText text="norrkoping@vineyard.se" />
	<Button label="Stäng" onclick={() => contact.close()} />
</dialog>
