import type { Question, SentencePart } from '#lib/types.ts';

export const en = {
	tagline: 'We are a group of university friends who build things together.',
	skipToContent: 'Skip to content',
	language: 'Language',
	nav: { home: 'Home', projects: 'Projects', blog: 'Blog', about: 'About' },
	home: {
		phrase: ['Little sleep', 'and pure enthusiasm.'],
		photos: { previous: 'Previous photo', next: 'Next photo', down: 'Scroll down' },
		contents: 'Contents',
		intro: [
			{
				id: 'about',
				title: 'Who we are',
				lead: 'Great question.',
				text: "We don't know either. PIBI."
			},
			{
				id: 'mission',
				title: 'Mission',
				lead: 'To catalyze the exponential transformation of the global ecosystem through disruptive, human-centric, AI-ready solutions.',
				text: 'In other words, building stuff we like.'
			},
			{
				id: 'vision',
				title: 'Vision',
				lead: "To be the global benchmark in paradigms that don't exist yet, for clients who don't either.",
				text: 'In other words, hanging out.'
			}
		],
		allProjects: 'All projects',
		latest: 'Latest posts',
		allPosts: 'All posts'
	},
	blogIntro: 'Occasional posts about what we learn along the way.',
	months: 'Months',
	projectsIntro: 'Things we have built, and things we are still building.',
	project: {
		more: 'Read more',
		website: 'Visit its website',
		status: { active: 'Active', finished: 'Finished', paused: 'Paused' },
		statusLabel: 'Status',
		builtBy: 'Built by',
		next: 'Next project'
	},
	post: {
		writtenBy: 'Written by',
		date: 'Date',
		readingTime: 'Reading time',
		next: 'Next post'
	},
	about: {
		title: 'About',
		sentence: [
			'PIBI is ',
			{ members: true },
			', friends from university who build things like ',
			{ text: 'a Minecraft server', to: 'projects/minecraft-server' },
			', ',
			{ text: 'write about it', to: 'blog' },
			' and ',
			{ text: 'like to talk', to: 'contact' },
			'.'
		] as SentencePart[],
		hint: 'Choose a coloured word to know more.',
		notes: { blog: 'Read what we learn while building.', contact: 'See how to reach us.' },
		questionsTitle: 'Questions',
		contact: 'Contact',
		// Keep the id "contact": other pages link to it.
		questions: [
			{
				id: 'name',
				question: 'What does the name mean?',
				answer: 'Nothing yet. We are still looking for words that fit the letters.'
			},
			{
				id: 'start',
				question: 'How did it start?',
				answer: 'It all started with wanting to make a public Minecraft server for every student at the University of Oviedo. After running a modded server for a small group, we launched the public one.'
			},
			{
				id: 'ideas',
				question: 'How do you choose what to build?',
				answer: 'Based on what interests us, and on how much time and energy we have.'
			},
			{ id: 'join', question: 'Can I join?', answer: 'Not at the moment. That may change.' },
			{
				id: 'contact',
				question: 'How do I reach you?',
				answer: 'For any question or suggestion: theoficialpibi@gmail.com'
			}
		] as Question[]
	},
	footer: { label: 'More pages', soon: 'Coming soon' },
	error: {
		notFound: 'We have not built this page yet.',
		notFoundText: 'Or the address has a typo.',
		game: {
			title: 'Build something while you are here',
			play: 'Play',
			again: 'Again',
			how: 'Click, tap or press space to drop the block',
			score: 'Blocks',
			best: 'Your best',
			leaderboard: 'Leaderboard: not coming soon.'
		},
		other: 'Something went wrong.',
		back: 'Back to the home page'
	}
};

/** Every language must provide exactly these texts. */
export type Messages = typeof en;
