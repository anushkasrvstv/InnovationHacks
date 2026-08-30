/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'IBM Plex Mono', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        bgbase: 'hsl(var(--bg-base) / <alpha-value>)',
        bgsurface: 'hsl(var(--bg-surface) / <alpha-value>)',
        bgpanel: 'hsl(var(--bg-panel) / <alpha-value>)',
        bgactive: 'hsl(var(--bg-active) / <alpha-value>)',
        borderdim: 'hsl(var(--border-dim) / <alpha-value>)',
        borderbright: 'hsl(var(--border-bright) / <alpha-value>)',
        textprimary: 'hsl(var(--text-primary) / <alpha-value>)',
        textsecondary: 'hsl(var(--text-secondary) / <alpha-value>)',
        textdim: 'hsl(var(--text-dim) / <alpha-value>)',
        accent: {
          DEFAULT: 'hsl(var(--accent) / <alpha-value>)',
          foreground: 'hsl(var(--accent-foreground) / <alpha-value>)',
          light: 'hsl(var(--accent-light) / <alpha-value>)',
        },
        status: {
          done: 'hsl(var(--status-done) / <alpha-value>)',
          progress: 'hsl(var(--status-progress) / <alpha-value>)',
          review: 'hsl(var(--status-review) / <alpha-value>)',
          blocked: 'hsl(var(--status-blocked) / <alpha-value>)',
        }
      }
    },
  },
  plugins: [],
}
