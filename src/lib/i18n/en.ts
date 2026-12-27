export const en = {
	tagline: 'We are a group of university friends who build things together.',
	skipToContent: 'Skip to content',
	language: 'Language',
	nav: { home: 'Home', projects: 'Projects', blog: 'Blog', members: 'Members' },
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
		builtBy: 'Built by',
		links: 'Links'
	},
	post: { by: 'By' },
	member: { more: 'More about', soon: 'Coming soon' },
	about: {
		title: 'About',
		body: 'Placeholder: the story of PIBI goes here.',
		contact: 'Contact',
		contactBody: 'Placeholder: how to reach us goes here.'
	},
	footer: { label: 'More pages', soon: 'Coming soon' },
	error: {
		notFound: 'This page does not exist.',
		other: 'Something went wrong.',
		back: 'Back to the home page'
	}
};

/** Every language must provide exactly these texts. */
export type Messages = typeof en;
