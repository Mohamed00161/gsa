import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [messages, setMessages] = useState([]);

  // 🆕 States for feedback (reply)
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");

  // ✅ Fetch functions
  useEffect(() => {
    fetchProducts();
    fetchOrders();
    fetchMessages();
  }, []);

  const fetchProducts = () => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(() => toast.error("Failed to fetch products"));
  };

  const fetchOrders = () => {
    fetch("http://localhost:3000/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch(() => toast.error("Failed to fetch orders"));
  };

  const fetchMessages = () => {
    fetch("http://localhost:3000/messages")
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch(() => toast.error("Failed to fetch messages"));
  };

  // 💬 Send feedback (reply)
  const handleSendFeedback = (id) => {
    if (!replyText.trim()) {
      toast.error("Please type your feedback!");
      return;
    }

    fetch(`http://localhost:3000/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reply: replyText }),
    })
      .then((res) => res.json())
      .then(() => {
        toast.success("Feedback sent!");
        setReplyText("");
        setReplyingTo(null);
        fetchMessages();
      })
      .catch(() => toast.error("Failed to send feedback"));
  };

  // ❌ Delete message
  const handleDeleteMessage = (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;

    fetch(`http://localhost:3000/messages/${id}`, { method: "DELETE" })
      .then(() => {
        toast.success("Message deleted!");
        fetchMessages();
      })
      .catch(() => toast.error("Failed to delete message"));
  };

  // ✅ Delete product
  const handleDeleteProduct = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    fetch(`http://localhost:3000/products/${id}`, { method: "DELETE" })
      .then(() => {
        toast.success("Product deleted!");
        fetchProducts();
      })
      .catch(() => toast.error("Failed to delete product"));
  };

  // ✅ Mark order as delivered
  const handleMarkDelivered = (id) => {
    fetch(`http://localhost:3000/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "Delivered" }),
    })
      .then((res) => res.json())
      .then(() => {
        toast.success("Order marked as delivered!");
        fetchOrders();
      })
      .catch(() => toast.error("Failed to update order"));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* ✅ Sidebar (unchanged) */}
      <div className="w-64 bg-green-700 text-white flex flex-col py-6">
        <h2 className="text-2xl font-bold text-center mb-8">Admin Panel</h2>
        <nav className="space-y-2">
          <button
            onClick={() => setActiveTab("products")}
            className={`w-full text-left px-4 py-2 rounded ${
              activeTab === "products" ? "bg-green-900" : "hover:bg-green-800"
            }`}
          >
            🏗️ Products
          </button>
          <button
            onClick={() => setActiveTab("addProduct")}
            className={`w-full text-left px-4 py-2 rounded ${
              activeTab === "addProduct"
                ? "bg-green-900"
                : "hover:bg-green-800"
            }`}
          >
            ➕ Add Product
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`w-full text-left px-4 py-2 rounded ${
              activeTab === "orders" ? "bg-green-900" : "hover:bg-green-800"
            }`}
          >
            📦 Orders
          </button>
          <button
            onClick={() => setActiveTab("messages")}
            className={`w-full text-left px-4 py-2 rounded ${
              activeTab === "messages" ? "bg-green-900" : "hover:bg-green-800"
            }`}
          >
            💬 Messages
          </button>
        </nav>

        <button
          onClick={() => navigate("/")}
          className="mt-auto bg-red-600 hover:bg-red-700 text-white mx-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* ✅ Main Content */}
      <div className="flex-1 p-8">
        {/* 🏗️ Products */}
        {activeTab === "products" && (
          <section>
            <h1 className="text-3xl font-bold text-green-700 mb-6">
              Product List
            </h1>
            {products.length === 0 ? (
              <p className="text-gray-500">No products available.</p>
            ) : (
              <div className="overflow-x-auto bg-white shadow-md rounded-lg">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-green-600 text-white">
                    <tr>
                      <th className="px-4 py-3">Image</th>
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Price</th>
                      <th className="px-4 py-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-16 h-16 object-cover rounded"
                          />
                        </td>
                        <td className="px-4 py-3">{p.name}</td>
                        <td className="px-4 py-3">${p.price}</td>
                        <td className="px-4 py-3 text-center">
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* ➕ Add Product */}
        {activeTab === "addProduct" && (
          <section>
            <h1 className="text-3xl font-bold text-green-700 mb-6">
              Add New Product
            </h1>
            <AddProduct onProductAdded={fetchProducts} />
          </section>
        )}

        {/* 📦 Orders */}
        {activeTab === "orders" && (
          <section>
            <h1 className="text-3xl font-bold text-green-700 mb-6">
              Orders Management
            </h1>
            {orders.length === 0 ? (
              <p className="text-gray-500">No orders yet.</p>
            ) : (
              <div className="overflow-x-auto bg-white shadow-md rounded-lg">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-green-600 text-white">
                    <tr>
                      <th className="px-4 py-3">Customer</th>
                      <th className="px-4 py-3">Product</th>
                      <th className="px-4 py-3">Total</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-3">{order.customer}</td>
                        <td className="px-4 py-3">{order.product}</td>
                        <td className="px-4 py-3">${order.total}</td>
                        <td className="px-4 py-3">{order.status}</td>
                        <td className="px-4 py-3 text-center">
                          {order.status !== "Delivered" && (
                            <button
                              onClick={() => handleMarkDelivered(order.id)}
                              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                            >
                              Mark Delivered
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* 💬 Messages with Feedback */}
        {activeTab === "messages" && (
          <section>
            <h1 className="text-3xl font-bold text-green-700 mb-6">
              Customer Messages & Feedback
            </h1>

            {messages.length === 0 ? (
              <p className="text-gray-500">No messages yet.</p>
            ) : (
              <div className="overflow-x-auto bg-white shadow-md rounded-lg">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-green-600 text-white">
                    <tr>
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Message</th>
                      <th className="px-4 py-3">Feedback</th>
                      <th className="px-4 py-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {messages.map((msg) => (
                      <tr
                        key={msg.id}
                        className="border-b hover:bg-gray-50 transition align-top"
                      >
                        <td className="px-4 py-3 font-medium">{msg.name}</td>
                        <td className="px-4 py-3">{msg.email}</td>
                        <td className="px-4 py-3 w-1/3">{msg.message}</td>
                        <td className="px-4 py-3 text-green-700">
                          {msg.reply ? (
                            <p className="bg-green-50 p-2 rounded text-sm">
                              💬 {msg.reply}
                            </p>
                          ) : (
                            <p className="text-gray-400 italic">
                              No feedback yet
                            </p>
                          )}
                        </td>
                        <td className="px-4 py-3 text-center space-y-2">
                          {replyingTo === msg.id ? (
                            <div className="flex flex-col gap-2">
                              <textarea
                                value={replyText}
                                onChange={(e) =>
                                  setReplyText(e.target.value)
                                }
                                placeholder="Type feedback..."
                                className="border border-gray-300 rounded px-2 py-1 text-sm"
                              ></textarea>
                              <div className="flex gap-2 justify-center">
                                <button
                                  onClick={() => handleSendFeedback(msg.id)}
                                  className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                                >
                                  Send
                                </button>
                                <button
                                  onClick={() => {
                                    setReplyingTo(null);
                                    setReplyText("");
                                  }}
                                  className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1 rounded text-sm"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <button
                                onClick={() => setReplyingTo(msg.id)}
                                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                              >
                                Reply
                              </button>
                              <button
                                onClick={() => handleDeleteMessage(msg.id)}
                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                              >
                                Delete
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
