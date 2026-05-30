import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#233034",
        muted: "#66747a",
        line: "#d9e5e4",
        mint: "#dff5ef",
        "mint-strong": "#35a989",
        coral: "#ff806d",
        sun: "#ffd067",
        paper: "#fffaf3",
      },
      boxShadow: {
        soft: "0 18px 50px rgba(37, 55, 60, .14)",
        card: "0 10px 28px rgba(54, 72, 76, .08)",
      },
      fontFamily: {
        sans: ["Microsoft YaHei", "PingFang SC", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
