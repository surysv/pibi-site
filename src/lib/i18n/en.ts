import type { Question, SentencePart } from '#lib/types.ts';

export const en = {
	tagline: 'We are a group of university friends who build things together.',
	skipToContent: 'Skip to content',
	language: 'Language',
	nav: { home: 'Home', projects: 'Projects', blog: 'Blog', about: 'About' },
	home: {
		phrase: ['We build what', 'we wish existed.'],
		photos: { previous: 'Previous photo', next: 'Next photo', down: 'Scroll down' },
		contents: 'Contents',
		// Placeholder texts, to be replaced.
		intro: [
			{
				id: 'about',
				title: 'Who we are',
				lead: 'A small group of university friends who build things together.',
				text: 'Placeholder: a short paragraph about the group.'
			},
			{
				id: 'mission',
				title: 'Mission',
				lead: 'Turn the ideas we talk about into things people can use.',
				text: 'Placeholder: a short paragraph about how we work.'
			},
			{
				id: 'vision',
				title: 'Vision',
				lead: 'A place where curious people learn by building.',
				text: 'Placeholder: a short paragraph about where we want to go.'
			}
		],
		allProjects: 'All projects',
		latest: 'Latest posts',
		allPosts: 'All posts'
	},
	blogIntro: 'What we learn while building.',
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
		// Placeholder answers, to be replaced. Keep the id "contact": other pages link to it.
		questions: [
			{
				id: 'name',
				question: 'What does the name mean?',
				answer: 'Nothing yet. We are still looking for words that fit the letters.'
			},
			{
				id: 'start',
				question: 'How did it start?',
				answer: 'Placeholder: two or three sentences about how PIBI started.'
			},
			{
				id: 'ideas',
				question: 'How do you choose what to build?',
				answer: 'Placeholder: two or three sentences about how we choose.'
			},
			{ id: 'join', question: 'Can I join?', answer: 'Not at the moment. That may change.' },
			{
				id: 'contact',
				question: 'How do I reach you?',
				answer: 'Placeholder: how to reach us goes here.'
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
