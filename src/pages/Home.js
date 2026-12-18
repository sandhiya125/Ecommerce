import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box, Grid, Card, CardMedia, CardContent,
  Typography, Button, Container, Chip
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

const API = "http://localhost:5000/api";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/products`)
      .then(res => setProducts(res.data))
      .catch(err => console.log("Product Error:", err))
      .finally(() => setLoading(false));
  }, []);

  const buyProduct = async (product) => {
    const customerName = window.prompt("Enter your name:");
    if (!customerName) return;

    const email = window.prompt("Enter your email:");
    if (!email) return;

    try {
      const res = await axios.post(`${API}/orders`, {
        customerName,
        email,
        products: [{
          productId: product._id,
          name: product.name,
          price: product.price,
          quantity: 1
        }],
        totalAmount: product.price
      });

      alert("Order placed! Order ID: " + res.data._id);
    } catch (error) {
      alert("Order failed!");
      console.log(error);
    }
  };

  return (
    <Box sx={{ background: "#f4f6fb", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="xl">

        <Box sx={{
          background: "linear-gradient(135deg,#172554,#2563eb)",
          color: "white",
          textAlign: "center",
          p: 5,
          borderRadius: 4,
          mb: 5
        }}>
          <Typography variant="h3" fontWeight="bold">
            Welcome to MiniShop
          </Typography>
          <Typography variant="h6" sx={{ mt: 2 }}>
            Discover Amazing Products at Best Prices
          </Typography>
          <Typography sx={{ mt: 1 }}>
            Shop Smart • Shop Easy • Shop Online
          </Typography>
        </Box>

        <Typography variant="h4" fontWeight="bold"
          sx={{ mb: 3, color: "#172554" }}>
          Our Products
        </Typography>

        {loading ? (
          <Typography>Loading products...</Typography>
        ) : products.length === 0 ? (
          <Typography>No products available</Typography>
        ) : (
          <Grid container spacing={3}>
            {products.map(product => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product._id}>
                <Card sx={{
                  height: "100%",
                  borderRadius: 3,
                  boxShadow: 3,
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: 7
                  }
                }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={product.image}
                    alt={product.name}
                    sx={{ objectFit: "cover" }}
                  />

                  <CardContent>
                    <Chip label={product.category}
                      color="primary" size="small" />

                    <Typography variant="h6" fontWeight="bold" sx={{ mt: 1 }}>
                      {product.name}
                    </Typography>

                    <Typography color="text.secondary" sx={{ my: 1 }}>
                      {product.description}
                    </Typography>

                    <Typography variant="h5" color="primary"
                      fontWeight="bold">
                      ₹{product.price}
                    </Typography>

                    <Typography sx={{ my: 1 }}>
                      Stock: {product.stock}
                    </Typography>

                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<ShoppingCartIcon />}
                      disabled={product.stock <= 0}
                      onClick={() => buyProduct(product)}
                      sx={{ background: "#172554", mt: 1 }}
                    >
                      Buy Now
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
}

export default Home;