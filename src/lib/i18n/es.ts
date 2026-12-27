import type { Messages } from './en.ts';

export const es: Messages = {
	tagline: 'Somos un grupo de amigos de la universidad que construye cosas en equipo.',
	skipToContent: 'Saltar al contenido',
	language: 'Idioma',
	nav: { home: 'Inicio', projects: 'Proyectos', blog: 'Blog', members: 'Miembros' },
	home: {
		phrase: ['Construimos lo que', 'queremos que exista.'],
		photos: { previous: 'Foto anterior', next: 'Foto siguiente', down: 'Bajar' },
		contents: 'Contenido',
		// Textos de ejemplo, por reemplazar.
		intro: [
			{
				id: 'about',
				title: 'Quiénes somos',
				lead: 'Un pequeño grupo de amigos de la universidad que construye cosas en equipo.',
				text: 'Texto de ejemplo: un párrafo corto sobre el grupo.'
			},
			{
				id: 'mission',
				title: 'Misión',
				lead: 'Convertir las ideas de las que hablamos en cosas que la gente pueda usar.',
				text: 'Texto de ejemplo: un párrafo corto sobre cómo trabajamos.'
			},
			{
				id: 'vision',
				title: 'Visión',
				lead: 'Un lugar donde la gente curiosa aprenda construyendo.',
				text: 'Texto de ejemplo: un párrafo corto sobre hacia dónde queremos ir.'
			}
		],
		allProjects: 'Todos los proyectos',
		latest: 'Últimas entradas',
		allPosts: 'Todas las entradas'
	},
	blogIntro: 'Lo que aprendemos construyendo.',
	months: 'Meses',
	projectsIntro: 'Cosas que hemos construido y cosas que seguimos construyendo.',
	project: {
		more: 'Leer más',
		website: 'Visitar su web',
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
