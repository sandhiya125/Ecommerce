import React, { useState, useEffect } from "react";
import {
  Container, Typography, TextField, Button,
  Card, CardContent, Grid, IconButton
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "", price: "", category: "", image: ""
  });
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5000/api/products";

  const loadProducts = async () => {
    try {
      const res = await fetch(API);
      setProducts(await res.json());
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSubmit = async () => {
    if (!form.name || !form.price) {
      alert("Enter product details");
      return;
    }

    await fetch(editId ? `${API}/${editId}` : API, {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    setForm({ name: "", price: "", category: "", image: "" });
    setEditId(null);
    loadProducts();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete product?")) {
      await fetch(`${API}/${id}`, { method: "DELETE" });
      loadProducts();
    }
  };

  const handleEdit = (p) => {
    setForm({
      name: p.name,
      price: p.price,
      category: p.category,
      image: p.image || ""
    });
    setEditId(p._id);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Admin Panel
      </Typography>

      <Card sx={{ p: 2, mb: 4 }}>
        <CardContent>
          <Typography variant="h6" mb={2}>
            {editId ? "Edit Product" : "Add Product"}
          </Typography>

          {["name", "price", "category", "image"].map((field) => (
            <TextField
              key={field}
              fullWidth
              label={field.toUpperCase()}
              type={field === "price" ? "number" : "text"}
              value={form[field]}
              onChange={(e) =>
                setForm({ ...form, [field]: e.target.value })
              }
              sx={{ mb: 2 }}
            />
          ))}

          <Button variant="contained" onClick={handleSubmit}>
            {editId ? "Update" : "Add Product"}
          </Button>
        </CardContent>
      </Card>

      <Grid container spacing={2}>
        {products.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p._id}>
            <Card sx={{ p: 2 }}>
              <Typography variant="h6">{p.name}</Typography>
              <Typography>₹{p.price}</Typography>
              <Typography>{p.category}</Typography>

              <IconButton color="primary" onClick={() => handleEdit(p)}>
                <EditIcon />
              </IconButton>

              <IconButton color="error" onClick={() => handleDelete(p._id)}>
                <DeleteIcon />
              </IconButton>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Admin;