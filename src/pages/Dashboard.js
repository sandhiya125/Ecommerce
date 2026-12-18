import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent
} from "@mui/material";

import InventoryIcon from "@mui/icons-material/Inventory";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";

import { Link } from "react-router-dom";

function Dashboard() {
  const cards = [
    {
      title: "Admin",
      description: "Add, Edit and Delete Products",
      icon: <InventoryIcon sx={{ fontSize: 45 }} />,
      path: "/admin",
      color: "#2563eb"
    },
    {
      title: "Orders",
      description: "View Customer Orders",
      icon: <ShoppingCartIcon sx={{ fontSize: 45 }} />,
      path: "/orders",
      color: "#059669"
    },
    {
      title: "Order Tracking",
      description: "Track Your Orders",
      icon: <LocalShippingIcon sx={{ fontSize: 45 }} />,
      path: "/tracking",
      color: "#d97706"
    }
  ];

  return (
    <Box sx={{ p: 4, background: "#f1f5f9", minHeight: "100vh" }}>
      <Typography variant="h4" fontWeight="bold" mb={1}>
        Admin Dashboard
      </Typography>

      <Typography color="text.secondary" mb={4}>
        Welcome to MiniShop Management
      </Typography>

      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid item xs={12} md={4} key={card.title}>
            <Card
              component={Link}
              to={card.path}
              sx={{
                textDecoration: "none",
                borderRadius: 3,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: 6
                }
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ color: card.color, mb: 2 }}>
                  {card.icon}
                </Box>

                <Typography variant="h5" fontWeight="bold">
                  {card.title}
                </Typography>

                <Typography color="text.secondary" mt={1}>
                  {card.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Dashboard;