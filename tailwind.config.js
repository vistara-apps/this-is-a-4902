/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(217, 91%, 60%)",
        "primary-hover": "hsl(217, 91%, 50%)",
        accent: "hsl(142, 76%, 36%)",
        "accent-negative": "hsl(0, 84%, 60%)",
        bg: "hsl(222, 47%, 11%)",
        surface: "hsl(222, 47%, 15%)",
        "surface-hover": "hsl(222, 47%, 18%)",
        border: "hsl(222, 47%, 22%)",
        text: "hsl(210, 40%, 98%)",
        "text-muted": "hsl(215, 20%, 65%)",
        success: "hsl(142, 76%, 36%)",
        warning: "hsl(38, 92%, 50%)",
        error: "hsl(0, 84%, 60%)",
      },
      fontFamily: {
        mono: ["ui-monospace", "SFMono-Regular", "Consolas", "monospace"],
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(222, 47%, 5%, 0.4)',
        'card-hover': '0 8px 24px hsla(222, 47%, 5%, 0.5)',
        'glow': '0 0 20px hsla(217, 91%, 60%, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}