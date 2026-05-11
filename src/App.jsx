import { useMemo, useState } from "react";
import {
  ThemeProvider,
  CssBaseline,
  Box,
  Toolbar,
} from "@mui/material";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

import { getTheme } from "./theme";

const ProtectedRoute = ({ children }) => {
  const isAuth = localStorage.getItem("auth");

  return isAuth ? children : <Navigate to="/login" />;
};

const AppContent = ({ mode, toggleTheme }) => {
  const location = useLocation();

  const isLoginPage = location.pathname === "/login";

  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar only after login */}
      {!isLoginPage && <Sidebar />}

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: isLoginPage ? 0 : 3,
          width: "100%",
          minHeight: "100vh",
          bgcolor: mode === "light" ? "#f4f6f8" : "#121212",
        }}
      >
        {/* Topbar only after login */}
        {!isLoginPage && (
          <>
            <Topbar toggleTheme={toggleTheme} />
            <Toolbar />
          </>
        )}

        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/users"
            element={
              <ProtectedRoute>
                <Users />
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Box>
    </Box>
  );
};

function App() {
  const [mode, setMode] = useState("light");

  const theme = useMemo(() => getTheme(mode), [mode]);

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <BrowserRouter>
        <AppContent
          mode={mode}
          toggleTheme={toggleTheme}
        />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;