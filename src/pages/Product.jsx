import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Milk,
  Apple,
  Drumstick,
  Leaf,
  Sandwich,
  Store,
  ShoppingBag,
  PackageCheck,
  XCircle,
  Trash2,
  ShoppingCart,
} from "lucide-react";

function Products() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeTab, setActiveTab] = useState("products");
  const [showCheckout, setShowCheckout] = useState(false);
  const [destination, setDestination] = useState(
    localStorage.getItem("lastDestination") || ""
  );
  const [paymentMethod, setPaymentMethod] = useState(
    localStorage.getItem("lastPaymentMethod") || "cash"
  );
  const [phone, setPhone] = useState(localStorage.getItem("lastPhone") || "");
  const navigate = useNavigate();

  // ✅ Fetch all products
  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then(setProducts)
      .catch(console.error);
  }, []);

  // ✅ Fetch user orders
  const fetchOrders = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return;
    fetch(`http://localhost:3000/orders?userId=${user.id}`)
      .then((res) => res.json())
      .then(setOrders)
      .catch(console.error);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ✅ Filter by category
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter(
          (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
        );

  // ✅ Add to cart (allow multiple quantities)
  const addToCart = (product) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      toast.error("Please sign in first to order.");
      navigate("/signin");
      return;
    }

    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
      toast.success(`Added another ${product.name} to cart!`);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      toast.success(`${product.name} added to cart!`);
    }
  };

  // ✅ Remove item completely
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
    toast.success("Removed from cart.");
  };

  // ✅ Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // ✅ Increase quantity
  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // ✅ Place combined order
  const handleConfirmOrder = () => {
    if (cart.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    if (!destination.trim()) {
      toast.error("Please enter your delivery destination.");
      return;
    }

    if (!phone.trim()) {
      toast.error("Please enter your phone number for delivery contact.");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return;

    const orderItems = cart.map((item) => ({
      id: Date.now() + Math.random(),
      userId: user.id,
      username: user.name,
      productId: item.id,
      productName: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
      destination,
      phone,
      paymentMethod,
      date: new Date().toLocaleString(),
      status: "Pending",
    }));

    // Save orders
    Promise.all(
      orderItems.map((o) =>
        fetch("http://localhost:3000/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(o),
        })
      )
    )
      .then(() => {
        toast.success("✅ All products ordered successfully!");
        localStorage.setItem("lastDestination", destination);
        localStorage.setItem("lastPhone", phone);
        localStorage.setItem("lastPaymentMethod", paymentMethod);
        setCart([]);
        setShowCheckout(false);
        fetchOrders();
      })
      .catch(() => toast.error("❌ Failed to place your order."));
  };

  // ✅ Cancel order
  const handleCancelOrder = (id) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;

    fetch(`http://localhost:3000/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "Cancelled" }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setOrders((prev) =>
          prev.map((order) => (order.id === id ? updated : order))
        );
        toast.success("Order cancelled successfully!");
      })
      .catch(() => toast.error("Failed to cancel order"));
  };

  // ✅ Delete cancelled order
  const handleDeleteOrder = (id) => {
    if (!window.confirm("Delete this order permanently?")) return;

    fetch(`http://localhost:3000/orders/${id}`, { method: "DELETE" })
      .then(() => {
        setOrders((prev) => prev.filter((order) => order.id !== id));
        toast.success("🗑️ Order deleted successfully!");
      })
      .catch(() => toast.error("❌ Failed to delete order"));
  };

  const categories = [
    { key: "all", label: "All Products", icon: Store },
    { key: "milk", label: "Milk", icon: Milk },
    { key: "fruit", label: "Fruits", icon: Apple },
    { key: "meat", label: "Meat", icon: Drumstick },
    { key: "vegetable", label: "Vegetables", icon: Leaf },
    { key: "others", label: "Others", icon: Sandwich },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* 🧭 Sidebar */}
      <aside className="w-64 bg-green-800 text-white p-6 space-y-3">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          🌾 Dashboard
        </h2>

        <button
          onClick={() => setActiveTab("products")}
          className={`flex items-center gap-3 w-full text-left px-4 py-2 rounded transition ${
            activeTab === "products"
              ? "bg-yellow-400 text-green-900 font-semibold"
              : "hover:bg-green-700"
          }`}
        >
          <ShoppingBag size={18} /> Products
        </button>

        <button
          onClick={() => setActiveTab("orders")}
          className={`flex items-center gap-3 w-full text-left px-4 py-2 rounded transition ${
            activeTab === "orders"
              ? "bg-yellow-400 text-green-900 font-semibold"
              : "hover:bg-green-700"
          }`}
        >
          <PackageCheck size={18} /> My Orders
        </button>

        <div className="border-t border-green-600 my-4"></div>

        {activeTab === "products" && (
          <div>
            <h3 className="text-lg font-semibold mb-3">Categories</h3>
            {categories.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className={`flex items-center gap-3 w-full text-left px-4 py-2 rounded transition ${
                  selectedCategory === key
                    ? "bg-yellow-400 text-green-900 font-semibold"
                    : "hover:bg-green-700"
                }`}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </div>
        )}
      </aside>

      {/* 🛍️ Main Content */}
      <main className="flex-1 p-8 relative">
        {activeTab === "products" ? (
          <>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-green-700">
                {categories.find((c) => c.key === selectedCategory)?.label}
              </h1>

              <button
                onClick={() => setShowCheckout(true)}
                disabled={cart.length === 0}
                className={`flex items-center gap-2 px-4 py-2 rounded ${
                  cart.length === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-yellow-400 hover:bg-yellow-500"
                }`}
              >
                <ShoppingCart size={18} />
                Checkout ({cart.length})
              </button>
            </div>

            {filteredProducts.length === 0 ? (
              <p className="text-gray-500 text-center">
                No products available in this category.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition text-sm"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-36 w-full object-cover"
                    />
                    <div className="p-3">
                      <h3 className="font-semibold text-gray-800 truncate">
                        {product.name}
                      </h3>
                      <p className="text-green-600 font-medium">
                        KSh {product.price}
                      </p>
                      <p className="text-xs text-gray-500 capitalize mb-2">
                        {product.category}
                      </p>
                      <button
                        onClick={() => addToCart(product)}
                        className="mt-2 w-full bg-green-600 text-white text-xs py-1.5 rounded hover:bg-green-700"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold text-green-700 mb-8">My Orders</h1>
            {orders.length === 0 ? (
              <p className="text-gray-500 text-center">No orders yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white shadow-sm rounded-lg p-4 hover:shadow-md transition"
                  >
                    <img
                      src={order.image}
                      alt={order.productName}
                      className="h-32 w-full object-cover rounded-md mb-3"
                    />
                    <h3 className="font-semibold text-gray-800">
                      {order.productName}
                    </h3>
                    <p className="text-green-600 font-medium">
                      KSh {order.price} x {order.quantity}
                    </p>
                    <p className="text-sm text-gray-500">{order.date}</p>
                    <p className="text-sm text-gray-500">
                      📍 {order.destination}
                    </p>
                    <p className="text-sm text-gray-500">
                      📞 {order.phone}
                    </p>
                    <p className="text-sm text-gray-500">
                      💳 {order.paymentMethod}
                    </p>

                    <span
                      className={`inline-block mt-2 px-2 py-1 text-xs rounded ${
                        order.status === "Cancelled"
                          ? "bg-red-100 text-red-700"
                          : order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {order.status}
                    </span>

                    {order.status === "Pending" && (
                      <button
                        onClick={() => handleCancelOrder(order.id)}
                        className="flex items-center justify-center gap-2 w-full mt-3 bg-red-500 text-white text-xs py-1.5 rounded hover:bg-red-600"
                      >
                        <XCircle size={14} /> Cancel Order
                      </button>
                    )}

                    {order.status === "Cancelled" && (
                      <button
                        onClick={() => handleDeleteOrder(order.id)}
                        className="flex items-center justify-center gap-2 w-full mt-3 bg-gray-600 text-white text-xs py-1.5 rounded hover:bg-gray-700"
                      >
                        <Trash2 size={14} /> Delete Order
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {/* 🧾 Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-96 p-6 relative">
            <button
              onClick={() => setShowCheckout(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✖
            </button>
            <h2 className="text-xl font-semibold mb-4 text-green-700">
              Checkout
            </h2>

            <div className="max-h-40 overflow-y-auto mb-3 border rounded p-2">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center border-b py-1"
                >
                  <span>
                    {item.name} x {item.quantity}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="px-2 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      -
                    </button>
                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="px-2 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      +
                    </button>
                    <span className="text-green-600 font-medium">
                      KSh {item.price * item.quantity}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 text-xs hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <p className="font-semibold mb-2">
              Total:{" "}
              <span className="text-green-700">
                KSh{" "}
                {cart.reduce(
                  (sum, item) => sum + Number(item.price) * item.quantity,
                  0
                )}
              </span>
            </p>

            {/* 📍 Destination */}
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Delivery Destination
            </label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Enter your address or location"
              className="w-full border border-gray-300 rounded px-3 py-2 mb-3 focus:ring-2 focus:ring-green-500 outline-none"
            />

            {/* 📞 Phone Number */}
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              className="w-full border border-gray-300 rounded px-3 py-2 mb-3 focus:ring-2 focus:ring-green-500 outline-none"
            />

            {/* 💳 Payment Method */}
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Payment Method
            </label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:ring-2 focus:ring-green-500 outline-none"
            >
              <option value="cash">Cash on Delivery</option>
              <option value="mpesa">M-Pesa</option>
              <option value="card">Credit/Debit Card</option>
            </select>

            <button
              onClick={handleConfirmOrder}
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
            >
              Confirm All Orders
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;
