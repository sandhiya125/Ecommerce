import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box, Typography, Button, TextField, Paper,
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, IconButton
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

const API = "http://localhost:5000/api/products";

function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: ""
  });

  const [editId, setEditId] = useState(null);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(API);
      setProducts(res.data);
    } catch (error) {
      console.log("Product loading error", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      };

      if (editId) {
        await axios.put(`${API}/${editId}`, data);
        alert("Product updated successfully!");
      } else {
        await axios.post(API, data);
        alert("Product added successfully!");
      }

      setForm({
        name: "",
        description: "",
        price: "",
        category: "",
        image: "",
        stock: ""
      });

      setEditId(null);
      fetchProducts();
    } catch (error) {
      alert("Something went wrong!");
      console.log(error);
    }
  };

  const handleEdit = (product) => {
    setEditId(product._id);
    setForm({
      name: product.name,
      description: product.description || "",
      price: product.price,
      category: product.category,
      image: product.image || "",
      stock: product.stock
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      try {
        await axios.delete(`${API}/${id}`);
        fetchProducts();
        alert("Product deleted successfully!");
      } catch (error) {
        alert("Delete failed!");
      }
    }
  };

  return (
    <Box sx={{ p: 3, background: "#f1f5f9", minHeight: "100vh" }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Product Management
      </Typography>

      <Paper sx={{ p: 3, mb: 4, borderRadius: 3 }}>
        <Typography variant="h6" mb={2}>
          {editId ? "Edit Product" : "Add New Product"}
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          {["name", "description", "price", "category", "image", "stock"].map((field) => (
            <TextField
              key={field}
              fullWidth
              required={["name", "price", "category"].includes(field)}
              label={field.charAt(0).toUpperCase() + field.slice(1)}
              name={field}
              value={form[field]}
              onChange={handleChange}
              type={["price", "stock"].includes(field) ? "number" : "text"}
              sx={{ mb: 2 }}
            />
          ))}

          <Button type="submit" variant="contained">
            {editId ? "Update Product" : "Add Product"}
          </Button>

          {editId && (
            <Button
              sx={{ ml: 2 }}
              onClick={() => {
                setEditId(null);
                setForm({
                  name: "",
                  description: "",
                  price: "",
                  category: "",
                  image: "",
                  stock: ""
                });
              }}
            >
              Cancel
            </Button>
          )}
        </Box>
      </Paper>

      <Typography variant="h5" fontWeight="bold" mb={2}>
        All Products ({products.length})
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {products.map((product) => (
              <TableRow key={product._id}>
                <TableCell>{product.name}</TableCell>
                <TableCell>₹{product.price}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell>{product.stock}</TableCell>
                <TableCell>
                  <IconButton color="primary" onClick={() => handleEdit(product)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(product._id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default Admin;