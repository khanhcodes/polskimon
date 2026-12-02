import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Màu là biến CSS (globals.css) — dark mode theo prefers-color-scheme
        // đổi giá trị biến là đổi cả app, kể cả các class bg-*/text-*/border-*.
        paper: "var(--paper)",
        card: "var(--card)",
        ink: "var(--ink)",
        charcoal: "var(--charcoal)",
        line: "var(--line)",
        polred: "var(--red)",
        sage: "var(--sage)",
        butter: "var(--butter)",
        forest: "var(--forest)",
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', "system-ui", "sans-serif"],
        display: ['"Be Vietnam Pro"', "system-ui", "sans-serif"],
        polish: ["Lora", "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: {
        app: "1152px",
      },
    },
  },
  plugins: [],
};

export default config;
