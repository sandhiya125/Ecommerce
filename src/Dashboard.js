import React, { useState, useEffect } from "react";

const API = "http://localhost:5000/api";
const STATUSES = ["Placed", "Packed", "Shipped", "Delivered"];

export default function Dashboard() {
  const [page, setPage] = useState("user"); // "user" | "admin" | "track"
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [msg, setMsg] = useState("");

  // Admin product states
  const [form, setForm] = useState({ name: "", description: "", price: "", stock: "10" });
  const [editId, setEditId] = useState(null);

  // User order states
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [address, setAddress] = useState("");
  const [lastOrderId, setLastOrderId] = useState("");

  // Order tracking states
  const [trackId, setTrackId] = useState("");
  const [trackedOrder, setTrackedOrder] = useState(null);

  const loadProducts = async () => {
    try {
      const res = await fetch(`${API}/products`);
      const data = await res.json();
      if (res.ok) setProducts(data);
    } catch (err) {
      setMsg("Products load panna mudiyala: " + err.message);
    }
  };

  const loadOrders = async () => {
    try {
      const res = await fetch(`${API}/orders`);
      const data = await res.json();
      if (res.ok) setOrders(data);
    } catch (err) {
      setMsg("Orders load panna mudiyala: " + err.message);
    }
  };

  useEffect(() => {
    loadProducts();
    loadOrders();
  }, []);

  // Admin: Add or Edit Product
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const url = editId ? `${API}/products/${editId}` : `${API}/products`;
      const method = editId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setMsg(data.message || "Error saving product");
      setForm({ name: "", description: "", price: "", stock: "10" });
      setEditId(null);
      setMsg(editId ? "Product updated!" : "Product added!");
      loadProducts();
    } catch (err) {
      setMsg(err.message);
    }
  };

  const handleStartEdit = (product) => {
    setEditId(product._id);
    setForm({
      name: product.name,
      description: product.description || "",
      price: String(product.price),
      stock: String(product.stock),
    });
    setMsg("");
  };

  const handleDeleteProduct = async (id) => {
    setMsg("");
    try {
      const res = await fetch(`${API}/products/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) return setMsg(data.message || "Error deleting product");
      if (editId === id) {
        setEditId(null);
        setForm({ name: "", description: "", price: "", stock: "10" });
      }
      setMsg("Product deleted!");
      loadProducts();
    } catch (err) {
      setMsg(err.message);
    }
  };

  // User: Cart & Order
  const handleAddToCart = (product) => {
    setMsg("");
    setCart((prev) => {
      const exists = prev.find((item) => item.productId === product._id);
      if (exists) {
        return prev.map((item) =>
          item.productId === product._id
            ? { ...item, qty: Math.min(item.qty + 1, product.stock) }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product._id,
          name: product.name,
          price: product.price,
          stock: product.stock,
          qty: 1,
        },
      ];
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setMsg("");
    if (cart.length === 0) return setMsg("Cart-la product add pannunga");
    try {
      const res = await fetch(`${API}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          address,
          items: cart.map(({ productId, qty }) => ({ productId, qty })),
        }),
      });
      const data = await res.json();
      if (!res.ok) return setMsg(data.message || "Order place panna mudiyala");
      setLastOrderId(data._id);
      setTrackId(data._id);
      setCart([]);
      setCustomerName("");
      setAddress("");
      setMsg("Order placed! Order ID: " + data._id);
      loadProducts();
      loadOrders();
    } catch (err) {
      setMsg(err.message);
    }
  };

  // Order Tracking
  const handleTrackOrder = async (e) => {
    e.preventDefault();
    setMsg("");
    setTrackedOrder(null);
    if (!trackId.trim()) return;
    try {
      const res = await fetch(`${API}/orders/${trackId.trim()}`);
      const data = await res.json();
      if (!res.ok) return setMsg(data.message || "Order not found");
      setTrackedOrder(data);
    } catch (err) {
      setMsg(err.message);
    }
  };

  // Admin: Change Order Status
  const handleChangeStatus = async (orderId, status) => {
    setMsg("");
    try {
      const res = await fetch(`${API}/orders/${orderId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) return setMsg(data.message || "Status update aagala");
      loadOrders();
      if (trackedOrder && trackedOrder._id === orderId) {
        setTrackedOrder(data);
      }
    } catch (err) {
      setMsg(err.message);
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div>
      <h1>Mini E-Commerce Dashboard</h1>

      <div>
        <button onClick={() => setPage("user")}>User Page</button>{" "}
        <button onClick={() => setPage("track")}>Order Tracking</button>{" "}
        <button onClick={() => setPage("admin")}>Admin Control</button>
      </div>

      <hr />

      {msg && (
        <p>
          <strong>{msg}</strong>
        </p>
      )}

      {page === "user" && (
        <div>
          <h2>User Page - Products</h2>
          {products.length === 0 ? (
            <p>Products illa. Admin Control-la add pannunga.</p>
          ) : (
            <ul>
              {products.map((p) => (
                <li key={p._id}>
                  <strong>{p.name}</strong> - Rs.{p.price} (Stock: {p.stock})
                  {p.description && <div>{p.description}</div>}
                  <button disabled={p.stock <= 0} onClick={() => handleAddToCart(p)}>
                    {p.stock > 0 ? "Add to Cart / Order" : "Out of Stock"}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <hr />

          <h2>Cart & Order Checkout</h2>
          {cart.length === 0 ? (
            <p>Cart empty ah irukku.</p>
          ) : (
            <div>
              <ul>
                {cart.map((item) => (
                  <li key={item.productId}>
                    {item.name} x {item.qty} = Rs.{item.price * item.qty}{" "}
                    <button onClick={() => handleRemoveFromCart(item.productId)}>Remove</button>
                  </li>
                ))}
              </ul>
              <p>
                <strong>Total Amount: Rs.{cartTotal}</strong>
              </p>
            </div>
          )}

          <form onSubmit={handlePlaceOrder}>
            <div>
              <label>Customer Name: </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>
            <div>
              <label>Delivery Address: </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
            <button type="submit" disabled={cart.length === 0}>
              Place Order
            </button>
          </form>

          {lastOrderId && (
            <p>
              Last Order ID: <code>{lastOrderId}</code>{" "}
              <button
                onClick={() => {
                  setTrackId(lastOrderId);
                  setPage("track");
                }}
              >
                Track This Order
              </button>
            </p>
          )}
        </div>
      )}

      {page === "track" && (
        <div>
          <h2>Order Tracking Page</h2>
          <form onSubmit={handleTrackOrder}>
            <input
              type="text"
              placeholder="Enter Order ID"
              value={trackId}
              onChange={(e) => setTrackId(e.target.value)}
              required
            />{" "}
            <button type="submit">Track Order</button>
          </form>

          {trackedOrder && (
            <div>
              <h3>Order ID: {trackedOrder._id}</h3>
              <p>
                Customer: {trackedOrder.customerName} | Address: {trackedOrder.address}
              </p>
              <p>
                Current Status: <strong>{trackedOrder.status}</strong>
              </p>
              <p>Progress: {STATUSES.join(" -> ")}</p>
              <p>Total: Rs.{trackedOrder.totalAmount}</p>

              <h4>Ordered Items</h4>
              <ul>
                {trackedOrder.items.map((item, idx) => (
                  <li key={idx}>
                    {item.name} x {item.qty} (Rs.{item.price * item.qty})
                  </li>
                ))}
              </ul>

              <h4>Tracking History</h4>
              <ul>
                {trackedOrder.history.map((h, idx) => (
                  <li key={idx}>
                    {h.status} - {new Date(h.updatedAt).toLocaleString()}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {page === "admin" && (
        <div>
          <h2>Admin Control - {editId ? "Edit Product" : "Add Product"}</h2>
          <form onSubmit={handleSaveProduct}>
            <div>
              <label>Product Name: </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label>Description: </label>
              <input
                type="text"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>
            <div>
              <label>Price: </label>
              <input
                type="number"
                min="0"
                required
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>
            <div>
              <label>Stock: </label>
              <input
                type="number"
                min="0"
                required
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
              />
            </div>
            <button type="submit">{editId ? "Update Product" : "Add Product"}</button>
            {editId && (
              <button
                type="button"
                onClick={() => {
                  setEditId(null);
                  setForm({ name: "", description: "", price: "", stock: "10" });
                }}
              >
                Cancel
              </button>
            )}
          </form>

          <hr />

          <h2>Manage Products (Edit / Delete)</h2>
          {products.length === 0 ? (
            <p>No products yet.</p>
          ) : (
            <ul>
              {products.map((p) => (
                <li key={p._id}>
                  <strong>{p.name}</strong> - Rs.{p.price} (Stock: {p.stock}){" "}
                  <button onClick={() => handleStartEdit(p)}>Edit</button>{" "}
                  <button onClick={() => handleDeleteProduct(p._id)}>Delete</button>
                </li>
              ))}
            </ul>
          )}

          <hr />

          <h2>All Orders (Update Tracking Status)</h2>
          {orders.length === 0 ? (
            <p>No orders yet.</p>
          ) : (
            <ul>
              {orders.map((o) => (
                <li key={o._id}>
                  ID: <code>{o._id}</code> | {o.customerName} | Rs.{o.totalAmount} | Status:{" "}
                  <select
                    value={o.status}
                    onChange={(e) => handleChangeStatus(o._id, e.target.value)}
                  >
                    {STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}