import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class", // toggled by ThemeProvider adding .dark to <html>
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./contexts/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ── Primary: Green ───────────────────────────────────────── */
        primary: {
          DEFAULT: "#16a34a",
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
          950: "#052e16",
        },

        /* ── Secondary: Blue ──────────────────────────────────────── */
        secondary: {
          DEFAULT: "#1d4ed8",
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
          950: "#172554",
        },

        /* ── Tertiary: White / Neutral ────────────────────────────── */
        tertiary: {
          DEFAULT: "#ffffff",
          50: "#ffffff",
          100: "#f8fafc",
          200: "#f1f5f9",
          300: "#e2e8f0",
          400: "#cbd5e1",
          500: "#94a3b8",
          600: "#64748b",
          700: "#475569",
          800: "#1e293b",
          900: "#0f172a",
        },
      },

      /* Expose CSS vars as Tailwind utilities */
      backgroundColor: {
        surface: "var(--color-surface)",
        "surface-raised": "var(--color-surface-raised)",
        page: "var(--color-bg)",
      },
      textColor: {
        base: "var(--color-text)",
        muted: "var(--color-text-muted)",
        subtle: "var(--color-text-subtle)",
        accent: "var(--color-accent)",
      },
      borderColor: {
        base: "var(--color-border)",
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
      },
      transitionDuration: {
        fast: "150",
        base: "250",
        slow: "400",
      },
    },
  },
  plugins: [],
};

export default config;
