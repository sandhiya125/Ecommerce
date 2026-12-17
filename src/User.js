import React, { useEffect, useState } from "react";
import {
  Container, Typography, Grid, Card, CardContent,
  CardMedia, Button
} from "@mui/material";

function User() {
  const [products, setProducts] = useState([]);

  const API = "http://localhost:5000/api/products";

  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err));
  }, []);

  const orderProduct = async (product) => {
    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product._id,
          productName: product.name,
          price: product.price,
          status: "Order Placed"
        })
      });

      if (!res.ok) throw new Error("Order failed");

      alert("Order placed successfully!");
    } catch (error) {
      alert("Order failed. Check backend connection.");
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Our Products
      </Typography>

      <Grid container spacing={3}>
        {products.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p._id}>
            <Card sx={{ borderRadius: 3 }}>
              <CardMedia
                component="img"
                height="180"
                image={p.image || "https://placehold.co/400x250"}
                alt={p.name}
              />

              <CardContent>
                <Typography variant="h6" fontWeight="bold">
                  {p.name}
                </Typography>

                <Typography color="text.secondary">
                  {p.category}
                </Typography>

                <Typography color="primary" fontWeight="bold">
                  ₹{p.price}
                </Typography>

                <Button
                  fullWidth
                  variant="contained"
                  sx={{ mt: 2 }}
                  onClick={() => orderProduct(p)}
                >
                  Order Now
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default User;