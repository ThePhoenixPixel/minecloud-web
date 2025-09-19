import { createTheme } from "@mui/material/styles";

export const MainThemeLight = createTheme({
    palette: {
        mode: "light",
        primary: { main: "#1976d2" },       // Hauptakzent (Buttons, Icons)
        secondary: { main: "#64b5f6" },     // Sekundär-Akzent
        background: {
            default: "#f0f2f5",               // Main-Content Hintergrund
            paper: "#ffffff"                   // Cards, Accordions
        },
        text: {
            primary: "#0d47a1",                // Haupttext
            secondary: "#1565c0"               // Akzenttext
        },
        divider: "#e0e0e0"                   // Linien / Trennungen
    },
    components: {
        MuiAccordion: {
            styleOverrides: {
                root: {
                    backgroundColor: "#e3f2fd"     // Accordion Hintergrund hell
                },
            },
        },
    },
});

export const MainThemeDark = createTheme({
    palette: {
        mode: "dark",
        primary: { main: "#90caf9" },       // helle Blautöne für Akzente
        secondary: { main: "#42a5f5" },     // Sekundär-Akzent
        background: {
            default: "#121212",               // dunkler Hintergrund
            paper: "#1e1e1e"                  // Cards / Accordions dunkel
        },
        text: {
            primary: "#ffffff",                // Haupttext
            secondary: "#b0bec5"               // Sekundärtext
        },
        divider: "#37474f"                   // Linien / Trennungen
    },
    components: {
        MuiAccordion: {
            styleOverrides: {
                root: {
                    backgroundColor: "#1e1e1e"     // Accordion Hintergrund dunkel
                },
            },
        },
    },
});
