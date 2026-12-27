/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        app: v("app"),
        card: v("card"),
        subtle: v("subtle"),
        line: v("line"),
        ink: v("ink"),
        body: v("body"),
        muted: v("muted"),
        faint: v("faint"),
        ghost: v("ghost"),
        primary: v("primary"),
        "primary-text": v("primary-text"),
        lime: v("lime"),
        "on-lime": v("on-lime"),
        positive: v("positive"),
        negative: v("negative"),
      },
      fontFamily: {
        jakarta: ["PlusJakartaSans_500Medium"],
        "jakarta-semibold": ["PlusJakartaSans_600SemiBold"],
        "jakarta-bold": ["PlusJakartaSans_700Bold"],
        "jakarta-extrabold": ["PlusJakartaSans_800ExtraBold"],
      },
    },
  },
  plugins: [],
};
