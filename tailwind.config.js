/** @type {import('tailwindcss').Config} */
export default {
    content: ["./*.html"],
    theme: {
        extend: {
            colors: {
                'primary': '#FF9F0A',        // Apple soft orange
                'primary-dark': '#FF8C00',   // Apple orange dark
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'glass': '0 8px 32px 0 rgba(255, 159, 10, 0.08)',
                'float': '0 20px 40px -5px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.06)',
                'apple': '0 4px 16px rgba(0, 0, 0, 0.08)',
            },
            animation: {
                'blob': 'blob 7s infinite ease-in-out',
            },
            keyframes: {
                blob: {
                    '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
                    '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
                    '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
                }
            }
        },
    },
    plugins: [],
}
