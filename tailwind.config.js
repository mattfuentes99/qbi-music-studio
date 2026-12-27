/** Only the colours the Music Studio page uses; values live in src/index.css. */
const token = (name) => `hsl(var(--${name}))`;

export default {
  content: ["./index.html", "./privacy/index.html", "./legal/index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: token("border"),
        background: token("background"),
        foreground: token("foreground"),
        accent: { DEFAULT: token("accent"), foreground: token("accent-foreground") },
        muted: { DEFAULT: token("muted"), foreground: token("muted-foreground") },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
      },
      // QBI! house style: square default corners.
      borderRadius: { lg: "var(--radius)", md: "calc(var(--radius) - 2px)", sm: "calc(var(--radius) - 4px)" },
    },
  },
  plugins: [],
};
