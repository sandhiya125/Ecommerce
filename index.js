const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log('MongoDB Connected');

        const count = await Product.countDocuments();

        if (count === 0) {
            await Product.insertMany([
                {
                    name: 'Wireless Headphones',
                    description: 'High quality wireless headphones with clear sound.',
                    price: 1499,
                    category: 'Electronics',
                    stock: 20,
                    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'
                },
                {
                    name: 'Smart Watch',
                    description: 'Smart watch with fitness and health tracking features.',
                    price: 2499,
                    category: 'Electronics',
                    stock: 15,
                    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'
                },
                {
                    name: 'Running Shoes',
                    description: 'Comfortable shoes for daily walking and running.',
                    price: 1999,
                    category: 'Fashion',
                    stock: 25,
                    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'
                },
                {
                    name: 'Travel Backpack',
                    description: 'Spacious backpack for college and travel.',
                    price: 999,
                    category: 'Accessories',
                    stock: 18,
                    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600'
                },
                {
                    name: 'Sunglasses',
                    description: 'Stylish sunglasses for everyday use.',
                    price: 799,
                    category: 'Fashion',
                    stock: 30,
                    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600'
                },
                {
                    name: 'Coffee Mug',
                    description: 'Premium ceramic coffee mug.',
                    price: 299,
                    category: 'Home',
                    stock: 40,
                    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600'
                }
            ]);

            console.log('Sample products added');
        }

        app.listen(process.env.PORT || 5000, () => {
            console.log('Server running on port 5000');
        });
    })
    .catch((err) => {
        console.log('MongoDB Error:', err.message);
    });


// PRODUCT MODEL

const productSchema = new mongoose.Schema({
    name: String,
    description: String,
    price: Number,
    category: String,
    stock: Number,
    image: String
});

const Product = mongoose.model('Product', productSchema);


// ORDER MODEL

const orderSchema = new mongoose.Schema({
    orderId: {
        type: String,
        unique: true
    },
    customerName: String,
    phone: String,
    address: String,
    product: {
        productId: String,
        name: String,
        price: Number,
        quantity: Number,
        image: String
    },
    totalAmount: Number,
    status: {
        type: String,
        enum: [
            'Order Placed',
            'Confirmed',
            'Shipped',
            'Out for Delivery',
            'Delivered',
            'Cancelled'
        ],
        default: 'Order Placed'
    },
    orderDate: {
        type: Date,
        default: Date.now
    }
});

const Order = mongoose.model('Order', orderSchema);


// HOME

app.get('/', (req, res) => {
    res.send('Mini E-commerce API is running');
});


// GET ALL PRODUCTS

app.get('/products', async (req, res) => {
    try {
        const products = await Product.find().sort({ _id: -1 });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: 'Unable to get products' });
    }
});


// ADD PRODUCT

app.post('/products', async (req, res) => {
    try {
        const { name, description, price, category, stock, image } = req.body;

        if (!name || !description || !category || price == null || stock == null) {
            return res.status(400).json({ message: 'Please fill all product fields' });
        }

        const product = await Product.create({
            name,
            description,
            price,
            category,
            stock,
            image
        });

        res.status(201).json(product);
    } catch (err) {
        res.status(500).json({ message: 'Unable to add product' });
    }
});


// EDIT PRODUCT

app.put('/products/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json(product);
    } catch (err) {
        res.status(500).json({ message: 'Unable to update product' });
    }
});


// DELETE PRODUCT

app.delete('/products/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json({ message: 'Product deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Unable to delete product' });
    }
});


// PLACE ORDER

app.post('/orders', async (req, res) => {
    try {
        const { customerName, phone, address, productId, quantity } = req.body;

        if (!customerName || !phone || !address || !productId || !quantity) {
            return res.status(400).json({ message: 'Please fill all order details' });
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            return res.status(400).json({ message: 'Enter a valid 10-digit phone number' });
        }

        if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
            return res.status(400).json({ message: 'Enter a valid quantity' });
        }

        const selectedProduct = await Product.findById(productId);

        if (!selectedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }

        if (selectedProduct.stock < Number(quantity)) {
            return res.status(400).json({ message: 'Not enough stock available' });
        }

        selectedProduct.stock -= Number(quantity);
        await selectedProduct.save();

        const newOrder = await Order.create({
            orderId: 'ORD' + Date.now(),
            customerName,
            phone,
            address,
            product: {
                productId: selectedProduct._id.toString(),
                name: selectedProduct.name,
                price: selectedProduct.price,
                quantity: Number(quantity),
                image: selectedProduct.image
            },
            totalAmount: selectedProduct.price * Number(quantity),
            status: 'Order Placed'
        });

        res.status(201).json({
            message: 'Order placed successfully',
            orderId: newOrder.orderId
        });

    } catch (err) {
        res.status(500).json({ message: 'Unable to place order' });
    }
});


// GET ALL ORDERS FOR ADMIN

app.get('/orders', async (req, res) => {
    try {
        const orders = await Order.find().sort({ orderDate: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: 'Unable to get orders' });
    }
});


// TRACK ORDER

app.get('/orders/:orderId', async (req, res) => {
    try {
        const order = await Order.findOne({
            orderId: req.params.orderId
        });

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json(order);
    } catch (err) {
        res.status(500).json({ message: 'Unable to track order' });
    }
});


// UPDATE ORDER STATUS FROM ADMIN

app.put('/orders/:id/status', async (req, res) => {
    try {
        const allowedStatuses = [
            'Order Placed',
            'Confirmed',
            'Shipped',
            'Out for Delivery',
            'Delivered',
            'Cancelled'
        ];

        if (!allowedStatuses.includes(req.body.status)) {
            return res.status(400).json({ message: 'Invalid order status' });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json(order);
    } catch (err) {
        res.status(500).json({ message: 'Unable to update order status' });
    }
});