/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Design tokens — resolved from CSS variables so the dark/light/palette
        // switch stays purely declarative (see src/index.css).
        bg: "var(--bg)",
        "bg-soft": "var(--bg-soft)",
        surface: "var(--surface)",
        panel: "var(--panel)",
        "panel-hover": "var(--panel-hover)",
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
        text: "var(--text)",
        muted: "var(--muted)",
        muted2: "var(--muted2)",
        muted3: "var(--muted3)",
        heading: "var(--heading)",
        accent: "var(--accent)",
        "accent-ink": "var(--accent-ink)",
        violet: "var(--violet)",
        "violet-bg": "var(--violet-bg)",
        "violet-brd": "var(--violet-brd)",
        chip: "var(--chip)",
        "chip-brd": "var(--chip-brd)",
        "rail-bg": "var(--rail-bg)",
        "img-card-bg": "var(--img-card-bg)",
        "eyebrow-brd": "var(--eyebrow-brd)",
      },
      fontFamily: {
        head: ["var(--font-head)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "var(--card-shadow)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 24s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
