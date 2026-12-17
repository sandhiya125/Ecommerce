
import { useEffect, useState } from 'react';
import axios from 'axios';

import {
    Box, Paper, Typography, Chip, Button,
    TextField, Divider, Stack
} from '@mui/material';

import {
    CheckCircle, LocalShipping, Inventory2,
    Person, Phone, LocationOn, CalendarMonth,
    ShoppingBag
} from '@mui/icons-material';

const Ecommerce = () => {

    const [orders, setOrders] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        axios.get("http://localhost:5000")
            .then((res) => setOrders(res.data))
            .catch((err) => console.log(err));
    }, []);

    const filteredValue = orders.filter((item) =>
        item.orderId?.toString().includes(search)
    );

    const statusSteps = (order) => {
        const status = order.orderStatus?.toLowerCase() || "";

        if (status.includes("delivered")) return 4;
        if (status.includes("out")) return 3;
        if (status.includes("transit")) return 2;
        if (status.includes("shipped")) return 1;
        return 0;
    };

    const Info = ({ icon, label, value }) => (
        <Stack direction="row" spacing={1.5} alignItems="center">
            {icon}
            <Box>
                <Typography variant="caption" color="text.secondary">
                    {label}
                </Typography>
                <Typography fontWeight="600">
                    {value || "Not Available"}
                </Typography>
            </Box>
        </Stack>
    );

    return (
        <Box sx={{ bgcolor: "#f4f6fa", minHeight: "100vh", p: 3 }}>

            <TextField
                placeholder="Search Order ID"
                size="small"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{ mb: 3, bgcolor: "white", width: 280 }}
            />

            {filteredValue.map((i, index) => {

                const active = statusSteps(i);

                const steps = [
                    {
                        title: "Order Confirmed",
                        date: i.orderDate,
                        time: "",
                        desc: "Order received and verified"
                    },
                    {
                        title: `Shipped from ${i.shippedLocation}`,
                        date: i.shippedDate,
                        time: i.shippedTime,
                        desc: "Dispatched from shipping location"
                    },
                    {
                        title: `In Transit via ${i.transiLocation}`,
                        date: i.transiDate,
                        time: "",
                        desc: "Passed transit point"
                    },
                    {
                        title: `Out for Delivery to ${i.orderLocation}`,
                        date: i.deliverDate,
                        time: i.deliverTime,
                        desc: "Courier assigned - Out for final delivery"
                    }
                ];

                return (

                    <Paper key={i._id || index}
                        elevation={2}
                        sx={{ borderRadius: 3, overflow: "hidden" }}>

                        {/* HEADER */}

                        <Box sx={{ p: 3 }}>
                            <Typography color="text.secondary" variant="body2">
                                Dashboard / Order History / #{i.orderId}
                            </Typography>

                            <Stack
                                direction={{ xs: "column", sm: "row" }}
                                justifyContent="space-between"
                                alignItems={{ sm: "center" }}
                                mt={2}
                                spacing={2}
                            >
                                <Box>
                                    <Typography variant="h5" fontWeight="bold">
                                        Order Details — #{i.orderId}
                                    </Typography>

                                    <Typography color="text.secondary">
                                        Placed on {i.orderDate} • Item: {i.orderProduct}
                                    </Typography>
                                </Box>

                                <Stack direction="row" spacing={1}>
                                    <Chip
                                        label={i.orderStatus}
                                        color="success"
                                    />

                                    <Button variant="outlined">
                                        Download Invoice
                                    </Button>
                                </Stack>
                            </Stack>
                        </Box>

                        <Divider />

                        {/* MAIN CONTENT */}

                        <Box sx={{
                            p: 3,
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                md: "1fr 1fr"
                            },
                            gap: 3
                        }}>

                            {/* SHIPMENT TRACKING */}

                            <Paper variant="outlined"
                                sx={{ p: 3, borderRadius: 3 }}>

                                <Stack direction="row"
                                    justifyContent="space-between">
                                    <Typography variant="h6" fontWeight="bold">
                                        Shipment Tracking
                                    </Typography>

                                    <Chip
                                        label="Live Updates"
                                        color="success"
                                        size="small"
                                    />
                                </Stack>

                                <Box mt={3}>
                                    {steps.map((step, index) => (
                                        <Stack
                                            key={index}
                                            direction="row"
                                            spacing={2}
                                            mb={3}
                                        >

                                            <Stack alignItems="center">
                                                {index === active ? (
                                                    <LocalShipping
                                                        color="primary"
                                                        sx={{ fontSize: 32 }}
                                                    />
                                                ) : index < active ? (
                                                    <CheckCircle
                                                        color="success"
                                                        sx={{ fontSize: 32 }}
                                                    />
                                                ) : (
                                                    <Inventory2
                                                        color="disabled"
                                                        sx={{ fontSize: 32 }}
                                                    />
                                                )}

                                                {index !== 3 && (
                                                    <Box sx={{
                                                        width: 2,
                                                        height: 55,
                                                        bgcolor: index < active
                                                            ? "success.main"
                                                            : "#ddd"
                                                    }} />
                                                )}
                                            </Stack>

                                            <Box
                                                sx={{
                                                    flex: 1,
                                                    p: 1,
                                                    borderRadius: 2,
                                                    bgcolor: index === active
                                                        ? "#e8f8f5"
                                                        : "transparent"
                                                }}
                                            >
                                                <Typography fontWeight="bold">
                                                    {step.title}
                                                </Typography>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {step.date} {step.time}
                                                </Typography>

                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    {step.desc}
                                                </Typography>

                                                {index === active && (
                                                    <Chip
                                                        label="Current Status"
                                                        color="success"
                                                        size="small"
                                                        sx={{ mt: 1 }}
                                                    />
                                                )}
                                            </Box>

                                        </Stack>
                                    ))}
                                </Box>
                            </Paper>

                          

                            <Stack spacing={3}>

                                

                                <Paper variant="outlined"
                                    sx={{ p: 3, borderRadius: 3 }}>

                                    <Typography variant="h6" fontWeight="bold">
                                        Product Details
                                    </Typography>

                                    <Stack direction="row" spacing={2} mt={3}>
                                        <Box sx={{
                                            bgcolor: "#f1f2f4",
                                            width: 110,
                                            height: 110,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            borderRadius: 2
                                        }}>
                                            <ShoppingBag
                                                sx={{ fontSize: 45, color: "gray" }}
                                            />
                                        </Box>

                                        <Box>
                                            <Typography fontWeight="bold">
                                                {i.orderProduct || i.orderName}
                                            </Typography>

                                            <Typography color="primary" fontWeight="bold">
                                                ₹{i.orderPrice}
                                            </Typography>

                                            <Typography variant="body2" color="text.secondary">
                                                Payment: {i.orderPayment}
                                            </Typography>

                                            <Typography variant="body2">
                                                Order Name: {i.orderName}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                </Paper>

                              

                                <Paper variant="outlined"
                                    sx={{ p: 3, borderRadius: 3 }}>

                                    <Typography variant="h6" fontWeight="bold">
                                        Delivery Information
                                    </Typography>

                                    <Box sx={{
                                        display: "grid",
                                        gridTemplateColumns: "1fr 1fr",
                                        gap: 3,
                                        mt: 3
                                    }}>

                                        <Info
                                            icon={<Person color="action" />}
                                            label="Name"
                                            value={i.customerName || "Customer"}
                                        />

                                        <Info
                                            icon={<Phone color="action" />}
                                            label="Contact"
                                            value={i.orderContact}
                                        />

                                        <Info
                                            icon={<LocationOn color="action" />}
                                            label="Destination"
                                            value={i.orderLocation}
                                        />

                                        <Info
                                            icon={<LocalShipping color="action" />}
                                            label="Delivery Status"
                                            value={i.orderStatus}
                                        />

                                        <Info
                                            icon={<CalendarMonth color="action" />}
                                            label="Est. Delivery"
                                            value={`${i.deliverDate} ${i.deliverTime || ""}`}
                                        />

                                    </Box>
                                </Paper>

                            </Stack>

                        </Box>

                        <Divider />

                        <Box sx={{ p: 2, textAlign: "center" }}>
                            <Typography color="text.secondary">
                                Need assistance? Contact Support or View FAQs
                            </Typography>
                        </Box>

                    </Paper>
                );
            })}

        </Box>
    );
};

export default Ecommerce;
