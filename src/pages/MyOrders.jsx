// ✅ MyOrders.jsx
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  // ✅ Fetch orders
  useEffect(() => {
    if (!user) return;

    fetch("http://localhost:3000/orders")
      .then((res) => res.json())
      .then((data) => {
        // ✅ Admin sees all, users see only theirs
        const filtered = isAdmin ? data : data.filter((o) => o.userId === user.id);
        setOrders(filtered);
      })
      .catch(console.error);
  }, [user, isAdmin]);

  // ✅ Cancel order (User)
  const handleCancelOrder = (id) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;

    fetch(`http://localhost:3000/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "Cancelled" }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setOrders((prev) => prev.map((order) => (order.id === id ? updated : order)));
        toast.success("Order cancelled successfully!");
      })
      .catch(() => toast.error("Failed to cancel order"));
  };

  // ✅ Admin: Approve order
  const handleApprove = (id) => {
    fetch(`http://localhost:3000/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "Approved" }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setOrders((prev) => prev.map((order) => (order.id === id ? updated : order)));
        toast.success("Order approved!");
      })
      .catch(() => toast.error("Failed to approve order"));
  };

  // ✅ Admin: Send for Delivery
  const handleSendForDelivery = (id) => {
    fetch(`http://localhost:3000/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "Out for Delivery" }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setOrders((prev) => prev.map((order) => (order.id === id ? updated : order)));
        toast.success("Order sent for delivery!");
      })
      .catch(() => toast.error("Failed to send for delivery"));
  };

  // ✅ Admin: Edit Order (simple inline example)
  const handleEdit = (id) => {
    const newStatus = prompt("Enter new status (Pending, Approved, Out for Delivery, Completed, Cancelled):");
    if (!newStatus) return;

    fetch(`http://localhost:3000/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setOrders((prev) => prev.map((order) => (order.id === id ? updated : order)));
        toast.success("Order updated!");
      })
      .catch(() => toast.error("Failed to edit order"));
  };

  // ✅ Admin: Delete Order
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;

    fetch(`http://localhost:3000/orders/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setOrders((prev) => prev.filter((order) => order.id !== id));
        toast.success("Order deleted!");
      })
      .catch(() => toast.error("Failed to delete order"));
  };

  // ✅ Redirect if not signed in
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-700">
        <p>Please sign in to view your orders.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-green-700 mb-6 text-center">
        {isAdmin ? "Manage All Orders" : "My Orders"}
      </h1>

      {orders.length === 0 ? (
        <p className="text-gray-500 text-center">No orders found.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow-md">
          <table className="w-full text-sm border-collapse">
            <thead className="bg-green-100 border-b border-gray-300">
              <tr>
                <th className="p-3 text-left">Product</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-left">User</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t hover:bg-gray-50 transition">
                  <td className="p-3 flex items-center gap-3">
                    <img
                      src={order.image}
                      alt={order.productName}
                      className="w-10 h-10 object-cover rounded"
                    />
                    <span>{order.productName}</span>
                  </td>
                  <td className="p-3 text-green-700 font-medium">${order.price}</td>
                  <td className="p-3">{order.userName || "—"}</td>
                  <td className="p-3">{order.date}</td>
                  <td
                    className={`p-3 font-semibold ${
                      order.status === "Cancelled"
                        ? "text-red-500"
                        : order.status === "Completed"
                        ? "text-green-600"
                        : order.status === "Out for Delivery"
                        ? "text-blue-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {order.status}
                  </td>
                  <td className="p-3 flex flex-wrap gap-2">
                    {/* User buttons */}
                    {!isAdmin && order.status === "Pending" && (
                      <button
                        onClick={() => handleCancelOrder(order.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600"
                      >
                        Cancel
                      </button>
                    )}

                    {/* Admin buttons */}
                    {isAdmin && (
                      <>
                        {order.status === "Pending" && (
                          <button
                            onClick={() => handleApprove(order.id)}
                            className="bg-green-500 text-white px-3 py-1 rounded text-xs hover:bg-green-600"
                          >
                            Approve
                          </button>
                        )}
                        {order.status === "Approved" && (
                          <button
                            onClick={() => handleSendForDelivery(order.id)}
                            className="bg-blue-500 text-white px-3 py-1 rounded text-xs hover:bg-blue-600"
                          >
                            Send for Delivery
                          </button>
                        )}
                        <button
                          onClick={() => handleEdit(order.id)}
                          className="bg-yellow-500 text-white px-3 py-1 rounded text-xs hover:bg-yellow-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(order.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600"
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
    </div>
  );
}

export default MyOrders;
