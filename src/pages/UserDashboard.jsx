import React, { useState, useEffect } from "react";
import { LogOut, ShoppingCart, User, List } from "lucide-react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // Fetch products from db.json or API
  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  // Add to cart
  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Calculate total price
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("user"); 
    navigate("/signin");
  };

  return (
    <div className="flex min-h-screen bg-green-50">
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full bg-green-700 text-white w-64 p-6 transform transition-transform duration-300 z-50 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <h2 className="text-2xl font-bold mb-8">User Dashboard</h2>

        <nav className="flex flex-col gap-4">
          <button className="flex items-center gap-3 hover:text-green-200 transition">
            <User size={20} /> Profile
          </button>
          <button className="flex items-center gap-3 hover:text-green-200 transition">
            <ShoppingCart size={20} /> My Cart ({cart.length})
          </button>
          <button className="flex items-center gap-3 hover:text-green-200 transition">
            <List size={20} /> Orders
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 hover:text-green-200 transition mt-8"
          >
            <LogOut size={20} /> Logout
          </button>
        </nav>
      </div>

      {/* Sidebar Toggle Button (for mobile) */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden fixed top-4 left-4 z-50 bg-green-700 text-white p-2 rounded"
      >
        ☰
      </button>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 p-6">
        <h1 className="text-3xl font-bold mb-6 text-green-700">
          Welcome to GSA Mini Farmers Market
        </h1>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded shadow p-4 flex flex-col justify-between"
            >
              <h2 className="font-bold text-lg mb-2">{product.name}</h2>
              <p className="mb-4">Stock: {product.stock}</p>
              <button
                onClick={() => addToCart(product)}
                className="bg-green-600 text-white py-2 rounded hover:bg-green-500 transition"
                disabled={product.stock === 0}
              >
                {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>
          ))}
        </div>

        {/* Cart Section */}
        {cart.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-white shadow-t p-4 border-t md:ml-64">
            <h2 className="text-xl font-bold mb-2">Shopping Cart</h2>
            <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <span>
                    {item.name} x {item.quantity}
                  </span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-600 hover:text-red-400"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between items-center">
              <span className="font-bold">Total: ${total.toFixed(2)}</span>
              <button
                onClick={() =>
                  alert(`Thank you for your purchase! Total: $${total.toFixed(2)}`)
                }
                className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-500 transition"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserDashboard;
