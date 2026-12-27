import type { Messages } from './en.ts';

export const es: Messages = {
	tagline: 'Somos un grupo de amigos de la universidad que construye cosas en equipo.',
	skipToContent: 'Saltar al contenido',
	language: 'Idioma',
	nav: { home: 'Inicio', projects: 'Proyectos', blog: 'Blog', members: 'Miembros' },
	home: {
		featured: 'Proyectos destacados',
		allProjects: 'Todos los proyectos',
		latest: 'Últimas entradas',
		allPosts: 'Todas las entradas'
	},
	project: {
		status: { active: 'Activo', finished: 'Terminado', paused: 'En pausa' },
		builtBy: 'Hecho por',
		links: 'Enlaces'
	},
	post: { by: 'Por' },
	member: { more: 'Más sobre', soon: 'Próximamente' },
	about: {
		title: 'Sobre nosotros',
		body: 'Texto de ejemplo: aquí va la historia de PIBI.',
		contact: 'Contacto',
		contactBody: 'Texto de ejemplo: aquí va cómo contactarnos.'
	},
	footer: { label: 'Más páginas', soon: 'Próximamente' },
	error: {
		notFound: 'Esta página no existe.',
		other: 'Algo ha salido mal.',
		back: 'Volver al inicio'
	}
};
