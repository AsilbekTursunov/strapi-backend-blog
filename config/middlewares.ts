export default [
	'strapi::logger',
	'strapi::errors',
	'strapi::security',
	{
		name: 'strapi::cors',
		config: {
			enabled: true,
			origin: [
				'https://strapi-blog-app.vercel.app', // frontend deploy url
				'http://localhost:5173', // dev frontend,
				'http://localhost:3000',
				'https://cypress-blogsite.vercel.app',
			],
			headers: ['Content-Type', 'Authorization', 'Origin', 'Accept'],
			methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
			credentials: true,
		},
	},
	'strapi::poweredBy',
	'strapi::query',
	'strapi::body',
	'strapi::session',
	'strapi::favicon',
	'strapi::public',
]
