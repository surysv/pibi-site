import type { Messages } from './en.ts';

export const es: Messages = {
	tagline: 'Somos un grupo de amigos de la universidad que construye cosas en equipo.',
	skipToContent: 'Saltar al contenido',
	language: 'Idioma',
	nav: { home: 'Inicio', projects: 'Proyectos', blog: 'Blog', about: 'Nosotros' },
	home: {
		phrase: ['Poco sueño', 'y muchas ganas.'],
		photos: { previous: 'Foto anterior', next: 'Foto siguiente', down: 'Bajar' },
		contents: 'Contenido',
		intro: [
			{
				id: 'about',
				title: 'Quiénes somos',
				lead: 'Qué buena pregunta.',
				text: 'No lo sabemos ni nosotros. PIBI.'
			},
			{
				id: 'mission',
				title: 'Misión',
				lead: 'Catalizar la transformación exponencial del ecosistema global mediante soluciones disruptivas, human-centric y AI-ready.',
				text: 'Es decir, construir cosas que nos gusten.'
			},
			{
				id: 'vision',
				title: 'Visión',
				lead: 'Ser el referente mundial en paradigmas que todavía no existen, para clientes que tampoco.',
				text: 'Es decir, pasar el rato.'
			}
		],
		allProjects: 'Todos los proyectos',
		latest: 'Últimas entradas',
		allPosts: 'Todas las entradas'
	},
	blogIntro: 'Posts esporádicos sobre lo que vamos aprendiendo.',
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
		// No cambies el id "contact": otras páginas lo enlazan.
		questions: [
			{
				id: 'name',
				question: '¿Qué significa el nombre?',
				answer: 'Todavía nada. Seguimos buscando palabras que encajen con las letras.'
			},
			{
				id: 'start',
				question: '¿Cómo empezó?',
				answer: 'Todo empezó con ganas de hacer un servidor de Minecraft público para todos los estudiantes de Uniovi. Después de llevar un servidor modded con un grupo reducido, lanzamos el servidor público.'
			},
			{
				id: 'ideas',
				question: '¿Cómo se elige qué construir?',
				answer: 'En base a nuestros intereses personales, tiempo y ganas.'
			},
			{
				id: 'join',
				question: '¿Puedo unirme?',
				answer: 'Por ahora no. Puede que cambie más adelante.'
			},
			{
				id: 'contact',
				question: '¿Cómo contactar con PIBI?',
				answer: 'Para cualquier consulta, duda, sugerencia: theoficialpibi@gmail.com'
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
