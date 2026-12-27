import type { Messages } from './en.ts';

export const es: Messages = {
	tagline: 'Somos un grupo de amigos de la universidad que construye cosas en equipo.',
	skipToContent: 'Saltar al contenido',
	language: 'Idioma',
	nav: { home: 'Inicio', projects: 'Proyectos', blog: 'Blog', about: 'Nosotros' },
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
		statusLabel: 'Estado',
		builtBy: 'Hecho por',
		next: 'Siguiente proyecto'
	},
	post: {
		writtenBy: 'Escrito por',
		date: 'Fecha',
		readingTime: 'Tiempo de lectura',
		next: 'Siguiente entrada'
	},
	about: {
		title: 'Sobre nosotros',
		sentence: [
			'PIBI somos ',
			{ members: true },
			', amigos de la universidad que construimos cosas como ',
			{ text: 'un servidor de Minecraft', to: 'projects/minecraft-server' },
			', ',
			{ text: 'escribimos sobre ello', to: 'blog' },
			' y ',
			{ text: 'disfrutamos charlando', to: 'contact' },
			'.'
		],
		hint: 'Elige una palabra de color para saber más.',
		notes: { blog: 'Lee lo que aprendemos construyendo.', contact: 'Mira cómo contactarnos.' },
		questionsTitle: 'Preguntas',
		contact: 'Contacto',
		// Respuestas de ejemplo, por reemplazar. No cambies el id "contact": otras páginas lo enlazan.
		questions: [
			{
				id: 'name',
				question: '¿Qué significa el nombre?',
				answer: 'Todavía nada. Seguimos buscando palabras que encajen con las letras.'
			},
			{
				id: 'start',
				question: '¿Cómo empezó?',
				answer: 'Texto de ejemplo: dos o tres frases sobre cómo empezó PIBI.'
			},
			{
				id: 'ideas',
				question: '¿Cómo se elige qué construir?',
				answer: 'Texto de ejemplo: dos o tres frases sobre cómo elegimos.'
			},
			{
				id: 'join',
				question: '¿Puedo unirme?',
				answer: 'Por ahora no. Puede que cambie más adelante.'
			},
			{
				id: 'contact',
				question: '¿Cómo contactar con PIBI?',
				answer: 'Texto de ejemplo: aquí va cómo contactarnos.'
			}
		]
	},
	footer: { label: 'Más páginas', soon: 'Próximamente' },
	error: {
		notFound: 'Todavía no hemos construido esta página.',
		notFoundText: 'O la dirección tiene una errata.',
		game: {
			title: 'Construye algo mientras tanto',
			play: 'Jugar',
			again: 'Otra vez',
			how: 'Haz clic, toca o pulsa espacio para soltar el bloque',
			score: 'Bloques',
			best: 'Tu récord',
			leaderboard: 'Clasificación: próximamente no.'
		},
		other: 'Algo ha salido mal.',
		back: 'Volver al inicio'
	}
};
