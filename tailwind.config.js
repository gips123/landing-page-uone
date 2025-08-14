/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#F18F01", // primary orange
          dark: "#E16F00",
          light: "#FDB24A",
        },
        burnt: "#E4572E", // red-orange accent
        sun: "#F2C14E", // warm yellow
        cream: "#FFF3D6", // soft cream
        ink: "#0B0B0B", // near-black
        mist: "#EDF2F7" // cool light gray
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(90deg, #F18F01 0%, #E4572E 100%)",
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(241, 143, 1, 0.35)",
      },
    },
  },
  plugins: [],
};


