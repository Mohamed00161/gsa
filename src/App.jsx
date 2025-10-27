// src/App.jsx
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Routes, Route, useLocation } from "react-router-dom";
import HomePage from "./pages/HomePage";
import About from "./pages/About";
import Services from "./pages/Services";
import Product from "./pages/Product";
import Contact from "./pages/Contact";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import AdminDashboard from "./AdminDasboard";
import UserDashboard from "./pages/UserDashboard";
import MyOrders from "./pages/MyOrders";

function App() {
  const location = useLocation();

  // ✅ Hide Navbar & Footer on these routes
  const hideLayout =
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/user");

  return (
    <div className="flex flex-col min-h-screen">
      {!hideLayout && <Navbar />}
      <Toaster position="top-center" />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/product" element={<Product />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/myorders" element={<MyOrders />} />

          {/* Dashboards */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/user" element={<UserDashboard />} />
        </Routes>
      </main>
      {!hideLayout && <Footer />}
    </div>
  );
}

export default App;
