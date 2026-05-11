import { useState } from "react";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      formData.email === "admin@gmail.com" &&
      formData.password === "123456"
    ) {
      localStorage.setItem("auth", "true");

      navigate("/");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#f4f6f8",
        p: 2,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          width: "100%",
          maxWidth: "420px",
          p: 4,
          borderRadius: "16px",
        }}
      >
        <Typography
          variant="h3"
          fontWeight="bold"
          mb={4}
          textAlign="center"
        >
          ADMIN LOGIN
        </Typography>

        <form
          onSubmit={handleLogin}
          autoComplete="off"
        >
          {/* Email */}
          <TextField
            fullWidth
            label="Email"
            type="email"
            name="email"
            margin="normal"
            value={formData.email}
            onChange={handleChange}
            required
            autoComplete="off"
          />

          {/* Password */}
          <TextField
            fullWidth
            label="Password"
            name="password"
            margin="normal"
            value={formData.password}
            onChange={handleChange}
            required
            autoComplete="new-password"
            type={
              showPassword ? "text" : "password"
            }
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    edge="end"
                  >
                    {showPassword ? (
                      <VisibilityOff />
                    ) : (
                      <Visibility />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* Login Button */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              mt: 4,
              py: 1.5,
              borderRadius: "10px",
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            LOGIN
          </Button>
        </form>
      </Paper>
    </Box>
  );
}

export default Login;