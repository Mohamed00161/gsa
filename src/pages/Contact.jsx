import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  HeartHandshake,
  ShieldCheck,
  Leaf,
  Headphones,
  MessageSquare,
  Smile,
  ChevronDown,
} from "lucide-react";

const FARM_COORDS = {
  lat: -1.292066,
  lng: 36.821946,
  name: "GSA Farmers Market, Nairobi, Kenya",
};

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [mapUrl, setMapUrl] = useState("");
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    const url = `https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=${FARM_COORDS.lat},${FARM_COORDS.lng}`;
    setMapUrl(url);
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  // ✅ Updated handleSubmit using .then() and POST to JSON server
  const handleSubmit = (e) => {
    e.preventDefault();

    const newMessage = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
      date: new Date().toLocaleString(),
    };

    fetch("http://localhost:3000/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newMessage),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to send message");
        }
        return res.json();
      })
      .then(() => {
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 4000);
      })
      .catch((err) => {
        console.error("Error:", err);
        alert("❌ Failed to send message. Try again.");
      });
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "How do I become a registered farmer or vendor?",
      a: "Simply sign up on our platform, fill out your farm details, and upload your verification documents. Once approved, you’ll have access to manage your listings and sales dashboard.",
    },
    {
      q: "Is there a fee to sell my products?",
      a: "GSA Farmers Market does not charge joining fees. However, a small commission may apply per transaction to maintain our secure and transparent system.",
    },
    {
      q: "Can I track my orders in real-time?",
      a: "Yes! Our system provides real-time order tracking, letting you see every stage — from placement to delivery confirmation.",
    },
    {
      q: "Do you offer technical support for farmers?",
      a: "Absolutely. Our support team offers training, resources, and one-on-one guidance to help you grow digitally and sustainably.",
    },
    {
      q: "Where is GSA Farmers Market located?",
      a: "We’re based in Nairobi, Kenya, but our community and services extend across East Africa through our digital marketplace.",
    },
  ];

  return (
    <div className="bg-gray text-gray-800 flex flex-col overflow-hidden">
      {/* 🌾 Hero Section */}
      <section
        className="relative flex flex-col items-center justify-center text-center bg-cover bg-center min-h-[60vh] px-6"
        style={{
          backgroundImage: "url('/images/con.jpg')",
          backgroundAttachment: "fixed",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Contact <span className="text-yellow-400">GSA Farmers Market</span>
          </h1>
          <p className="text-lg text-green-100">
            We’re here to help you grow — reach out anytime!
          </p>
        </motion.div>
      </section>

      {/* 🌿 Why Choose Us */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-green-800 mb-8"
          >
            Why Farmers & Buyers Trust Us
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <HeartHandshake className="w-10 h-10 text-green-700" />,
                title: "Reliable Partnerships",
                desc: "We connect trusted farmers and responsible buyers, ensuring fair trade and long-term relationships.",
              },
              {
                icon: <ShieldCheck className="w-10 h-10 text-green-700" />,
                title: "Verified & Safe Products",
                desc: "Every product is checked and verified — from the soil to your table — guaranteeing freshness and quality.",
              },
              {
                icon: <Leaf className="w-10 h-10 text-green-700" />,
                title: "Sustainable Agriculture",
                desc: "We empower farmers to grow sustainably with training, resources, and green farming innovations.",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="p-6 bg-gray-50 rounded-2xl shadow-md border border-green-100"
              >
                <div className="bg-green-100 p-4 rounded-full mx-auto mb-4 w-fit">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-green-800">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 💬 Support Center */}
      <section className="bg-green-50 py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-green-800 mb-8"
          >
            Customer Support Center
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Headphones className="w-9 h-9 text-green-700" />,
                title: "Technical Assistance",
                desc: "Need help using our farmer tools or dashboard? Our team is ready to guide you step by step.",
              },
              {
                icon: <MessageSquare className="w-9 h-9 text-green-700" />,
                title: "Sales & Inquiries",
                desc: "Have a question about selling, pricing, or product listings? We’ll help you make the most of your market.",
              },
              {
                icon: <Smile className="w-9 h-9 text-green-700" />,
                title: "Customer Relations",
                desc: "We value your feedback. Let’s work together to improve our services and grow our farming community.",
              },
            ].map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-md border border-green-100"
              >
                <div className="bg-green-100 p-4 rounded-full mx-auto mb-4 w-fit">{s.icon}</div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">{s.title}</h3>
                <p className="text-gray-600">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ❓ FAQ Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-green-800 text-center mb-10"
          >
            Frequently Asked Questions
          </motion.h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="border border-green-100 rounded-xl shadow-sm bg-gray-50"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="flex justify-between w-full p-5 text-left font-semibold text-green-800 focus:outline-none"
                >
                  {faq.q}
                  <motion.div
                    animate={{ rotate: activeFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="px-5 pb-4 text-gray-600"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ✉️ Contact Form + Map */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-green-800 mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block font-medium mb-1">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Your Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-green-600 text-white px-6 py-3 rounded-full flex items-center gap-2 font-semibold hover:bg-green-500"
              >
                <Send className="w-5 h-5" /> Send Message
              </motion.button>
              {submitted && (
                <p className="text-green-600 font-medium mt-3">
                  ✅ Message sent successfully!
                </p>
              )}
            </form>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden shadow-lg border-4 border-green-600"
          >
            {mapUrl ? (
              <iframe
                title="Farm Location"
                src={mapUrl}
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            ) : (
              <p className="text-center py-20 text-gray-400">Loading map...</p>
            )}
          </motion.div>
        </div>
      </section>

      {/* 🌾 CTA Footer */}
      <section className="bg-green-800 text-white text-center py-16 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-bold mb-4">
            Ready to Grow with GSA Farmers Market?
          </h2>
          <p className="text-green-100 mb-8">
            Join thousands of local farmers and buyers building a greener, smarter food system.
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="/signup"
            className="bg-yellow-400 text-green-900 px-8 py-3 rounded-full font-semibold shadow-md hover:bg-yellow-300 transition"
          >
            Join the Community 🌾
          </motion.a>
        </motion.div>
      </section>
    </div>
  );
}

export default Contact;
