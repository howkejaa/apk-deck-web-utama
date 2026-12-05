/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        abyss: '#0E1D21',
        tealDeep: '#122E34',
        plumDepth: '#622347',
        slateAccent: '#677E8A',
        silverInk: '#ABAFB5',
        roseMute: '#E0B4B2',
        verifiedGreen: '#14532D',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        depth: '0 22px 48px -14px rgba(3, 10, 13, 0.85), inset 0 1px 0 0 rgba(224, 180, 178, 0.14)',
        pill: '0 14px 36px -10px rgba(2, 9, 12, 0.9), inset 0 1px 0 0 rgba(171, 175, 181, 0.16)',
        radial: '0 24px 60px -12px rgba(2, 8, 11, 0.92), inset 0 1px 1px 0 rgba(224, 180, 178, 0.18)',
      },
    },
  },
  plugins: [],
};
