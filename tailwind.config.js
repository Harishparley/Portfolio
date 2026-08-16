/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0A0A0A',
        surface: '#0F0F13',
        card: '#141418',
        line: '#232329',
        muted: '#8F8F9A',
        ink: '#F4F4F6',
        signal: {
          DEFAULT: '#C97A52',
          dim: '#A35F3E',
          soft: 'rgba(201,122,82,0.12)',
        },
        forge: {
          DEFAULT: '#3ECF8E',
          soft: 'rgba(62,207,142,0.12)',
        },
        mint: '#3ADB8F',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-fade': 'linear-gradient(to bottom, transparent, #0A0A0A)',
        'radial-glow': 'radial-gradient(circle at 50% 0%, rgba(201,122,82,0.16), transparent 60%)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(201,122,82,0.25), 0 8px 40px rgba(201,122,82,0.12)',
        card: '0 1px 0 rgba(255,255,255,0.05) inset, 0 1px 2px rgba(0,0,0,0.4), 0 12px 24px -8px rgba(0,0,0,0.5), 0 24px 48px -24px rgba(0,0,0,0.55)',
        'card-lifted': '0 1px 0 rgba(255,255,255,0.07) inset, 0 2px 4px rgba(0,0,0,0.4), 0 16px 32px -8px rgba(0,0,0,0.55), 0 32px 64px -24px rgba(213, 82, 16, 0.22)',
      },
      keyframes: {
        blink: { '0%,49%': { opacity: 1 }, '50%,100%': { opacity: 0 } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        float: { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-10px)' } },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        marquee: 'marquee 28s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}