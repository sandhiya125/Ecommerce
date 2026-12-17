import React, { useEffect, useState } from "react";
import axios from "axios";

import {
  AppBar,
  Toolbar,
  Container,
  Typography,
  Box,
  Button,
  TextField,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Chip,
  IconButton,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Badge,
  CircularProgress,
  Snackbar,
  Alert
} from "@mui/material";

import {
  Search,
  ShoppingBag,
  ShoppingCart,
  FavoriteBorder,
  LocalOffer,
  ArrowForward,
  Close,
  Refresh
} from "@mui/icons-material";

import "./UserDashboard.css";

const API = "http://localhost:5000";

const fallbackImage =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600";

function UserDashboard({ setPage, setOrderId }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [customer, setCustomer] = useState({
    customerName: "",
    phone: "",
    address: "",
    quantity: 1
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [ordering, setOrdering] = useState(false);

  // Get products from backend
  const getProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(`${API}/products`);

      const data = Array.isArray(res.data)
        ? res.data
        : res.data.products || [];

      setProducts(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load products. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  // Categories
  const categories = [
    "All",
    ...new Set(
      products
        .map((item) => item.category)
        .filter(Boolean)
    )
  ];

  // Search and filter
  const filteredProducts = products.filter((product) => {
    const name = (product.name || "").toLowerCase();
    const cat = (product.category || "").toLowerCase();

    const matchesSearch =
      name.includes(search.toLowerCase()) ||
      cat.includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Open order dialog
  const openOrder = (product) => {
    setSelectedProduct(product);

    setCustomer({
      customerName: "",
      phone: "",
      address: "",
      quantity: 1
    });
  };

  // Input changes
  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  // Place order
  const placeOrder = async () => {
    if (
      !customer.customerName.trim() ||
      !customer.phone.trim() ||
      !customer.address.trim()
    ) {
      setMessageType("error");
      setMessage("Please fill all order details.");
      return;
    }

    if (!/^[0-9]{10}$/.test(customer.phone)) {
      setMessageType("error");
      setMessage("Enter a valid 10-digit phone number.");
      return;
    }

    const quantity = Number(customer.quantity);
    const stock = Number(selectedProduct.stock);

    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > stock
    ) {
      setMessageType("error");
      setMessage("Please enter a valid available quantity.");
      return;
    }

    try {
      setOrdering(true);

      const res = await axios.post(`${API}/orders`, {
        customerName: customer.customerName,
        phone: customer.phone,
        address: customer.address,
        productId: selectedProduct._id,
        quantity
      });

      setSelectedProduct(null);

      setOrderId(res.data.orderId);
      setPage("tracking");

    } catch (err) {
      setMessageType("error");
      setMessage(
        err.response?.data?.message || "Unable to place order."
      );

      getProducts();
    } finally {
      setOrdering(false);
    }
  };

  return (
    <Box className="shop-page">

      {/* NAVBAR */}
      <AppBar position="sticky" className="shop-navbar">
        <Toolbar className="nav-toolbar">

          <Box className="shop-logo">
            <ShoppingBag />
            <Typography variant="h5">
              ShopEase
            </Typography>
          </Box>

          <Box className="nav-links">
            <Button onClick={() => setCategory("All")}>
              Home
            </Button>

            <Button
              onClick={() =>
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth"
                })
              }
            >
              Products
            </Button>

            <Button onClick={getProducts}>
              Refresh
            </Button>
          </Box>

          <IconButton className="nav-cart">
            <Badge badgeContent={0} color="secondary">
              <ShoppingCart />
            </Badge>
          </IconButton>

        </Toolbar>
      </AppBar>

      {/* HERO SECTION */}
      <Box className="hero-section">
        <Container maxWidth="lg">
          <Box className="hero-content">

            <Box className="hero-text">

              <Chip
                icon={<LocalOffer />}
                label="YOUR EVERYDAY SHOPPING DESTINATION"
                className="hero-chip"
              />

              <Typography className="hero-title">
                Discover Your
                <br />
                <span>Perfect Style.</span>
              </Typography>

              <Typography className="hero-description">
                Explore our latest collection of amazing products.
                Find your favourites and enjoy a better shopping
                experience with ShopEase.
              </Typography>

              <Button
                variant="contained"
                endIcon={<ArrowForward />}
                className="hero-button"
                onClick={() =>
                  document.getElementById("products")?.scrollIntoView({
                    behavior: "smooth"
                  })
                }
              >
                Shop Now
              </Button>

              <Box className="hero-features">
                <Typography>✓ Quality Products</Typography>
                <Typography>✓ Easy Ordering</Typography>
                <Typography>✓ Fast Delivery</Typography>
              </Box>

            </Box>

            <Box className="hero-image">
  <img
    src="https://pexels.com"
    alt="Discount tags on shopping bags"
    style={{
      width: "100%",
      height: "280px",
      objectFit: "cover",
      borderRadius: "16px",
      display: "block",
    }}
  />
</Box>

          </Box>
        </Container>
      </Box>

      {/* PRODUCTS SECTION */}
      <Container maxWidth="lg" id="products" className="products-section">

        <Box className="section-heading">
          <Box>
            <Typography className="section-subtitle">
              OUR COLLECTION
            </Typography>

            <Typography variant="h4" className="section-title">
              Explore Products
            </Typography>

            <Typography color="text.secondary">
              Find something special for your everyday needs.
            </Typography>
          </Box>

          <Button
            startIcon={<Refresh />}
            onClick={getProducts}
            className="refresh-btn"
          >
            Refresh Products
          </Button>
        </Box>

        {/* SEARCH */}
        <TextField
          fullWidth
          placeholder="Search products or categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="product-search"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            )
          }}
        />

        {/* CATEGORY FILTER */}
        <Box className="category-buttons">
          {categories.map((item) => (
            <Button
              key={item}
              onClick={() => setCategory(item)}
              className={
                category === item
                  ? "category-active"
                  : "category-btn"
              }
            >
              {item}
            </Button>
          ))}
        </Box>

        {/* PRODUCT COUNT */}
        <Box className="product-count">
          <Typography variant="h6">
            Showing {filteredProducts.length} Products
          </Typography>
        </Box>

        {/* LOADING */}
        {loading && (
          <Box className="loading-box">
            <CircularProgress />
            <Typography>Loading products...</Typography>
          </Box>
        )}

        {/* ERROR */}
        {!loading && error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* PRODUCT GRID */}
        {!loading && !error && (
          <Box className="product-grid">

            {filteredProducts.map((product) => (
              <Card className="product-card" key={product._id}>

                <Box className="product-image-box">

                  <CardMedia
                    component="img"
                    image={product.image || fallbackImage}
                    alt={product.name || "Product"}
                    className="product-image"
                    onError={(e) => {
                      e.currentTarget.src = fallbackImage;
                    }}
                  />

                  <Chip
                    label={product.category || "General"}
                    className="product-category"
                  />

                  <IconButton className="favorite-btn">
                    <FavoriteBorder />
                  </IconButton>

                </Box>

                <CardContent className="product-content">

                  <Typography className="product-name">
                    {product.name}
                  </Typography>

                  <Typography className="product-description">
                    {product.description || "Quality product"}
                  </Typography>

                  <Box className="product-price-row">
                    <Typography className="product-price">
                      ₹{product.price}
                    </Typography>

                    <Chip
                      size="small"
                      label={
                        product.stock > 0
                          ? "In Stock"
                          : "Out of Stock"
                      }
                      color={
                        product.stock > 0
                          ? "success"
                          : "error"
                      }
                    />
                  </Box>

                </CardContent>

                <CardActions className="product-actions">

                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<ShoppingCart />}
                    disabled={Number(product.stock) <= 0}
                    onClick={() => openOrder(product)}
                  >
                    {product.stock > 0 ? "Buy Now" : "Out of Stock"}
                  </Button>

                </CardActions>

              </Card>
            ))}

            {filteredProducts.length === 0 && (
              <Box className="empty-products">
                <ShoppingBag sx={{ fontSize: 55 }} />

                <Typography variant="h5">
                  No Products Found
                </Typography>

                <Typography color="text.secondary">
                  Try searching with another product name.
                </Typography>
              </Box>
            )}

          </Box>
        )}

      </Container>

      {/* ORDER DIALOG */}
      <Dialog
        open={Boolean(selectedProduct)}
        onClose={() => !ordering && setSelectedProduct(null)}
        fullWidth
        maxWidth="sm"
      >

        <DialogTitle className="order-title">
          Complete Your Order

          <IconButton
            onClick={() => setSelectedProduct(null)}
            disabled={ordering}
          >
            <Close />
          </IconButton>
        </DialogTitle>

        <DialogContent>

          {selectedProduct && (
            <Box className="selected-product">

              <img
                src={selectedProduct.image || fallbackImage}
                alt={selectedProduct.name}
              />

              <Box>
                <Typography fontWeight="bold">
                  {selectedProduct.name}
                </Typography>

                <Typography color="primary" fontWeight="bold">
                  ₹{selectedProduct.price}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  Stock: {selectedProduct.stock}
                </Typography>
              </Box>

            </Box>
          )}

          <TextField
            fullWidth
            label="Customer Name"
            name="customerName"
            value={customer.customerName}
            onChange={handleChange}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Phone Number"
            name="phone"
            value={customer.phone}
            onChange={handleChange}
            inputProps={{ maxLength: 10 }}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            multiline
            rows={3}
            label="Delivery Address"
            name="address"
            value={customer.address}
            onChange={handleChange}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            select
            label="Quantity"
            name="quantity"
            value={customer.quantity}
            onChange={handleChange}
          >
            {Array.from(
              { length: Math.min(Number(selectedProduct?.stock || 0), 10) },
              (_, i) => i + 1
            ).map((qty) => (
              <MenuItem key={qty} value={qty}>
                {qty}
              </MenuItem>
            ))}
          </TextField>

          {selectedProduct && (
            <Typography className="total-price">
              Total: ₹
              {Number(selectedProduct.price) *
                Number(customer.quantity)}
            </Typography>
          )}

        </DialogContent>

        <DialogActions className="order-actions">

          <Button
            color="inherit"
            onClick={() => setSelectedProduct(null)}
            disabled={ordering}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={placeOrder}
            disabled={ordering}
          >
            {ordering ? "Placing..." : "Confirm Order"}
          </Button>

        </DialogActions>

      </Dialog>

      {/* NOTIFICATION */}
      <Snackbar
        open={Boolean(message)}
        autoHideDuration={4000}
        onClose={() => setMessage("")}
      >
        <Alert
          severity={messageType}
          onClose={() => setMessage("")}
        >
          {message}
        </Alert>
      </Snackbar>

      {/* FOOTER */}
      <Box className="shop-footer">
        <Typography variant="h6">
          ShopEase
        </Typography>

        <Typography>
          Your happiness, our priority. © 2026 ShopEase.
        </Typography>
      </Box>

    </Box>
  );
}

export default UserDashboard;