/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  // Tema oscuro activado por la clase .dark en <html> (src/theme/ThemeProvider).
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        primary: {
          DEFAULT: "hsl(var(--primary) / <alpha-value>)",
          foreground: "hsl(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary) / <alpha-value>)",
          foreground: "hsl(var(--secondary-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted) / <alpha-value>)",
          foreground: "hsl(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "hsl(var(--accent) / <alpha-value>)",
          foreground: "hsl(var(--accent-foreground) / <alpha-value>)",
        },
        border: "hsl(var(--border) / <alpha-value>)",
        ring: "hsl(var(--ring) / <alpha-value>)",
        card: {
          DEFAULT: "hsl(var(--card) / <alpha-value>)",
          foreground: "hsl(var(--card-foreground) / <alpha-value>)",
        },
        success: "hsl(var(--success) / <alpha-value>)",
        destructive: "hsl(var(--destructive) / <alpha-value>)",
        "brand-plate": "hsl(var(--brand-plate) / <alpha-value>)",
        "navy-deep": "hsl(var(--navy-deep) / <alpha-value>)",
        "navy-surface": "hsl(var(--navy-surface) / <alpha-value>)",
        "navy-elevated": "hsl(var(--navy-elevated) / <alpha-value>)",
        // Cabecera: tokens que cambian con el tema (antes colores fijos)
        "header-surface": "hsl(var(--header-surface) / <alpha-value>)",
        "header-foreground": "hsl(var(--header-foreground) / <alpha-value>)",
        "header-muted": "hsl(var(--header-muted) / <alpha-value>)",
        "header-muted-hover": "hsl(var(--header-foreground) / <alpha-value>)",
        "header-muted-bg": "hsl(var(--header-muted-bg) / <alpha-value>)",
      },
      fontFamily: {
        display: ["Space Grotesk", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        // Dependen del tema: sombra suave en claro, brillo azul discreto en oscuro
        glow: "0 6px 18px -8px hsl(var(--shadow-color) / calc(var(--shadow-strength) * 0.6)), 0 0 40px -12px hsl(var(--primary) / calc(0.35 * var(--glow-strength)))",
        card: "0 10px 30px -12px hsl(var(--shadow-color) / var(--shadow-strength))",
        elevated: "0 20px 50px -20px hsl(var(--shadow-color) / calc(var(--shadow-strength) * 1.5)), 0 0 0 1px hsl(var(--foreground) / 0.05)",
      },
      animation: {
        "novus-pulse": "novus-pulse 4s ease-in-out infinite",
        "novus-float": "novus-float 6s ease-in-out infinite",
      },
      keyframes: {
        "novus-pulse": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        "novus-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
