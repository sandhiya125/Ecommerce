import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  Link
} from "@mui/material";

import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    alert("Login form submitted successfully!");
    navigate("/dashboard");
  };

  return (
    <Box
      sx={{
        minHeight: "90vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage:
          "linear-gradient(rgba(15,23,42,0.85),rgba(37,99,235,0.75)),url(https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        p: 2
      }}
    >
      <Paper
        elevation={10}
        sx={{
          width: "100%",
          maxWidth: 420,
          p: 4,
          borderRadius: 4,
          textAlign: "center"
        }}
      >
        <ShoppingBagIcon
          sx={{ fontSize: 55, color: "#2563eb", mb: 1 }}
        />

        <Typography variant="h4" fontWeight="bold" color="#172554">
          MiniShop
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Welcome Back! Please Login
        </Typography>

        <Box component="form" onSubmit={handleLogin}>
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            margin="normal"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon color="primary" />
                </InputAdornment>
              )
            }}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            margin="normal"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon color="primary" />
                </InputAdornment>
              )
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              py: 1.4,
              borderRadius: 2,
              background: "#172554",
              fontWeight: "bold",
              "&:hover": { background: "#2563eb" }
            }}
          >
            LOGIN
          </Button>
        </Box>

        <Typography sx={{ mt: 3 }} color="text.secondary">
          New to MiniShop?{" "}
          <Link
            component="button"
            underline="hover"
            onClick={() => navigate("/")}
          >
            Back to Home
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}

export default Login;