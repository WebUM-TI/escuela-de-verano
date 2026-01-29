/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				'umanizales-verde-titulos': '#003333',
				'umanizales-verde-titulos-hover': '#285f5f',
				'umanizales-verde-generalidades': '#e0f2f1',
				'umanizales-verde-claro': '#a8cf45',
				'umanizales-verde-cyan': '#25c19b',
				'umanizales-gris-claro': '#eeeeee',
				'umanizales-verde-medio': '#65913e',
				'umanizales-color-iconos': '#DCA005',
				'umanizales-fondo-verde': '#00585b',
				'umanizales-generalidades': '#feeeba',
				'umanizales-fondo-foto-profesor': '#65b193 ',
				'umanizales-texto-amarillo': '#dca005',
				'umanizales-fondo-amarillo-banner': '#fedd72',
			},
			screens: {
				'3xl': '1980px',
			},
			keyframes: {
				'fade-in': {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' },
				},
			},
			animation: {
				'fade-in': 'fade-in 0.3s ease-in-out',
			},
		},
	},
	plugins: [
		require('@tailwindcss/forms'),
		require('@tailwindcss/aspect-ratio'),
	],
}
