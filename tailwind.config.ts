// tailwind.config.ts
const config = {
  theme: {
    extend: {
      colors: {
        bridge: {
          navy: '#0F172A',    // Primary Deep Background/Text
          emerald: '#10B981', // Action buttons (Funds/Success)
          slate: '#64748B',   // Secondary professional text
          gold: '#B45309',    // Subtle accents for "Premium" feel
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        serif: ['var(--font-playfair)', 'serif'], // Use for elegant headings
      },
    },
  },
}