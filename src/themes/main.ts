import { MantineProvider, createTheme } from "@mantine/core";

const mainTheme = createTheme({
  colors: {
    // Primary — "resonance" violet, used for main actions & brand
    resonance: [
      "#F3EEFF",
      "#E4D9FF",
      "#CBB3FF",
      "#AF8AFF",
      "#9566F5",
      "#7C4DE0", // [5] base shade
      "#6438C2",
      "#4E2B9C",
      "#3A2077",
      "#281655",
    ],
    // Accent — "match" amber, for similarity scores / highlights
    match: [
      "#FFF6E0",
      "#FFE8B3",
      "#FFD480",
      "#FFBE4D",
      "#FFA826",
      "#F58F00", // [5] base shade
      "#CC7600",
      "#A35E00",
      "#7A4600",
      "#523000",
    ],
    // Neutral — cool dark grays for a "late-night listening" feel
    ink: [
      "#F5F5F7",
      "#E4E4E9",
      "#C7C7D1",
      "#9A9AA8",
      "#6E6E7E",
      "#4B4B5C",
      "#34344A",
      "#232336",
      "#171724",
      "#0D0D15",
    ],
  },
  primaryColor: "resonance",
  primaryShade: { light: 5, dark: 6 },
  defaultRadius: "md",
  fontFamily: "Quattrocento, sans-serif",
  headings: {
    fontFamily: "RobotoMono, monospace",
    fontWeight: "600",
  },
  spacing: {
    xs: "0.5rem",
    sm: "0.75rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
  },
});

export default mainTheme;
