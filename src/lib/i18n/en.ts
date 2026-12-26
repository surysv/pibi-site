export const en = {
	tagline: 'We are a group of university friends who build things together.',
	skipToContent: 'Skip to content',
	language: 'Language',
	nav: { home: 'Home', projects: 'Projects', blog: 'Blog', members: 'Members' },
	home: {
		featured: 'Featured projects',
		allProjects: 'All projects',
		latest: 'Latest posts',
		allPosts: 'All posts'
	},
	project: {
		status: { active: 'Active', finished: 'Finished', paused: 'Paused' },
		builtBy: 'Built by',
		links: 'Links'
	},
	post: { by: 'By' },
	member: { more: 'More about', soon: 'Coming soon' },
	error: {
		notFound: 'This page does not exist.',
		other: 'Something went wrong.',
		back: 'Back to the home page'
	}
};

/** Every language must provide exactly these texts. */
export type Messages = typeof en;
