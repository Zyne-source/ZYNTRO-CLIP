import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        void: "#08070d",
        panel: "#11101a",
        violetglow: "#9b7bff"
      },
      boxShadow: {
        glow: "0 0 45px rgba(139, 92, 246, .18)"
      }
    }
  },
  plugins: []
};
export default config;