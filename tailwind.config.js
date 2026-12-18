// Tell Tailwind which app files to scan and register 3D transform utilities.
import plugin from 'tailwindcss/plugin'

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {} },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        '.preserve-3d': { transformStyle: 'preserve-3d' },
        '.backface-hidden': { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' },
        '.perspective-900': { perspective: '900px' },
        '.perspective-1200': { perspective: '1200px' },
      })
    }),
  ],
}
