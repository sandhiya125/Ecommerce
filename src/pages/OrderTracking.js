import React, { useState } from "react";
import axios from "axios";

import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Chip
} from "@mui/material";

const API = "http://localhost:5000/api/orders";

const steps = [
  "Placed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered"
];

function OrderTracking() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  const trackOrder = async () => {
    if (!orderId.trim()) {
      setError("Please enter your Order ID");
      return;
    }

    try {
      const res = await axios.get(`${API}/track/${orderId.trim()}`);
      setOrder(res.data);
      setError("");
    } catch (err) {
      setOrder(null);
      setError("Order not found. Please check your Order ID.");
    }
  };

  const currentStep = order
    ? steps.indexOf(order.status)
    : -1;

  return (
    <Box sx={{ p: 4, background: "#f1f5f9", minHeight: "100vh" }}>
      <Typography variant="h4" fontWeight="bold" mb={1}>
        Order Tracking
      </Typography>

      <Typography color="text.secondary" mb={4}>
        Track your order status here
      </Typography>

      <Paper sx={{ p: 4, borderRadius: 3, maxWidth: 750 }}>
        <TextField
          fullWidth
          label="Enter Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          sx={{ mb: 2 }}
        />

        <Button variant="contained" onClick={trackOrder}>
          Track Order
        </Button>

        {error && (
          <Typography color="error" mt={2}>
            {error}
          </Typography>
        )}

        {order && (
          <Box mt={4}>
            <Typography variant="h6" fontWeight="bold">
              Order Details
            </Typography>

            <Typography mt={2}>
              Customer: {order.customerName}
            </Typography>

            <Typography>
              Order ID: {order._id}
            </Typography>

            <Typography>
              Total Amount: ₹{order.totalAmount}
            </Typography>

            <Chip
              label={order.status}
              color="success"
              sx={{ mt: 2, mb: 3 }}
            />

            {order.status === "Cancelled" ? (
              <Typography color="error">
                This order has been cancelled.
              </Typography>
            ) : (
              <Stepper activeStep={currentStep} alternativeLabel>
                {steps.map((step) => (
                  <Step key={step}>
                    <StepLabel>{step}</StepLabel>
                  </Step>
                ))}
              </Stepper>
            )}
          </Box>
        )}
      </Paper>
    </Box>
  );
}

export default OrderTracking;