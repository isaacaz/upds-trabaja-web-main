const defaultTheme = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */

export default {
    content: ['./src/**/*.{js,jsx,ts,tsx}'],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                'primary': '#004686',
                'primary-dark': '#04274d',
                'primario': {
                    '50': '#eff7ff',
                    '100': '#deeeff',
                    '200': '#b6deff',
                    '300': '#76c3ff',
                    '400': '#2da6ff',
                    '500': '#028bf5',
                    '600': '#006cd2',
                    '700': '#0056aa',
                    '800': '#004686',
                    '900': '#073d73',
                    '950': '#04274d',
                },

            }
            , screens: {
                'smm': { max: "900px", min: "768px" }
            },

            fontFamily: {
                'poppins': ['Poppins', ...defaultTheme.fontFamily.sans],
            },

        },
    },
    plugins: [],
}

