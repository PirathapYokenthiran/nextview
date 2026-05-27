import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                vbox: {
                    dark: '#1C1C1C',
                    'dark-brown': '#2C1F1F',
                    'maroon': '#261d1b',
                    'dark-maroon': '#261d1b',
                    'dark-red': '#3C2525',
                    red: '#E52E2E',
                    'red-bright': '#D61A22',
                    'red-cta': '#E21717',
                    teal: '#508779',
                    'teal-light': '#7CDABF',
                    'green-btn': '#22c55e',
                    whatsapp: '#25D366',
                    gold: '#FBE383',
                    'gold-dark': '#c1ae70',
                    'red-orange': '#d65a4c',
                    'red-label': '#E74C3C',
                },
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.5s ease-out',
            },
            keyframes: {
                fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
                slideUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
            },
        },
    },

    plugins: [forms],
};
