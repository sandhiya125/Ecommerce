import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <AppBar position="static" sx={{ background: "#172554" }}>
      <Toolbar>
        <ShoppingBagIcon sx={{ mr: 1, fontSize: 30 }} />

        <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: "bold" }}>
          MiniShop
        </Typography>

        <Box>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>

          <Button color="inherit" component={Link} to="/dashboard">
            Dashboard
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;