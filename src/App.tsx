import { Box, IconButton, ThemeProvider, Toolbar } from "@mui/material";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// pages
import TaskPage from "./pages/TaskPage";
import Sidebar from "./components/Sidebar";
import {Brightness4, Brightness7} from "@mui/icons-material";
import {useState} from "react";
import {MainThemeDark, MainThemeLight} from "./theme";

function App() {
    const [darkMode, setDarkMode] = useState(false);
    const theme = darkMode ? MainThemeDark : MainThemeLight;

    return (
        <ThemeProvider theme={theme}>
            <BrowserRouter>
                <Box sx={{ display: "flex", minHeight: "100vh" }}>
                    {/* Sidebar links */}
                    <Sidebar />

                    {/* Main Content */}
                    <Box
                        component="main"
                        sx={{
                            flexGrow: 1,
                            p: 3,
                            bgcolor: "background.default",
                            color: "text.primary",
                            transition: "background-color 0.3s",
                        }}
                    >
                        <Toolbar sx={{ display: "flex", justifyContent: "flex-end" }}>
                            <IconButton onClick={() => setDarkMode(!darkMode)} color="inherit">
                                {darkMode ? <Brightness7 /> : <Brightness4 />}
                            </IconButton>
                        </Toolbar>

                        <Routes>
                            <Route path="/tasks" element={<TaskPage />} />
                            {/* weitere Seiten hier */}
                        </Routes>
                    </Box>
                </Box>
            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;
