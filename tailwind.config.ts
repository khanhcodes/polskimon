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
        paper: "#F7F5F0",
        ink: "#202522",
        charcoal: "#525650",
        line: "#E7E4DC",
        polred: "#C8463B",
        sage: "#A5B49D",
        butter: "#E8DDAE",
        forest: "#263B32",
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
