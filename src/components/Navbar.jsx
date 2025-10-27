import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/signin");
  };

  // Framer Motion variants for zoom effect
  const menuVariants = {
    hidden: { opacity: 0, scale: 0.8, y: -20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.2 } },
    exit: { opacity: 0, scale: 0.8, y: -20, transition: { duration: 0.1 } },
  };

  return (
    <nav className="bg-white text-green-600 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
        {/* Left - Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-wide hover:text-green-200 whitespace-nowrap"
        >
          GSA Farmers Market
        </Link>

        {/* Center - Nav Links */}
        <div className="hidden md:flex flex-1 justify-center space-x-8 font-medium">
          <Link to="/" className="hover:text-green-200 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-green-200 transition">
            About
          </Link>
          <Link to="/services" className="hover:text-green-200 transition">
            Services
          </Link>
          <Link to="/product" className="hover:text-green-200 transition">
            Product
          </Link>
          <Link to="/contact" className="hover:text-green-200 transition">
            Contact
          </Link>
        </div>

        {/* Right - Auth Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          {!user ? (
            <>
              <Link
                to="/signin"
                className="bg-white text-green-700 px-4 py-2 rounded-lg hover:bg-green-100 transition"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-400 transition"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-400 transition"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col space-y-1 focus:outline-none"
        >
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
        </button>
      </div>

      {/* Mobile Dropdown with Zoom Animation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
            className="md:hidden bg-green-800 text-white px-6 py-4 space-y-4 origin-top"
          >
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-green-200"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-green-200"
            >
              About
            </Link>
            <Link
              to="/services"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-green-200"
            >
              Services
            </Link>
            <Link
              to="/product"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-green-200"
            >
              Product
            </Link>
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-green-200"
            >
              Contact
            </Link>

            {!user ? (
              <>
                <Link
                  to="/signin"
                  onClick={() => setMenuOpen(false)}
                  className="block bg-white text-green-700 px-4 py-2 rounded-lg hover:bg-green-100"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMenuOpen(false)}
                  className="block bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-400"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <button
                onClick={() => {
                  setMenuOpen(false);
                  handleLogout();
                }}
                className="block w-full text-left bg-red-500 px-4 py-2 rounded-lg hover:bg-red-400"
              >
                Logout
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    
  );
}

export default Navbar;
