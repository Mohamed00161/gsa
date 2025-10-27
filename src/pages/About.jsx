import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Target,
  Eye,
  BookOpen,
  ShieldCheck,
  Handshake,
  Globe,
  Star,
} from "lucide-react";

function About() {
  const farmers = [
    {
      name: "Shukri mohamed",
      role: "Organic Vegetable Farmer",
      location: "Garissa, Kenya",
      image: "/images/farmer1.jpg",
      text: "I’ve doubled my income since joining GSA. The platform connects me directly with buyers.",
    },
    {
      name: "Aisha Abdallah",
      role: "Dairy Farmer",
      location: "Eldoret, Kenya",
      image: "/images/farmer2.jpg",
      text: "I love how easy it is to sell milk products online. Fair prices, fast payments, and support.",
    },
    {
      name: "Sadiq Mohamed",
      role: "Maize & Grain Supplier",
      location: "Kericho, Kenya",
      image: "/images/farmer3.jpg",
      text: "GSA gives me real-time insights on demand. I now plan my harvests better than ever.",
    },
  ];

  const [index, setIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % farmers.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [farmers.length]);

  return (
    <div className="bg-white text-gray-800 flex flex-col overflow-hidden">
      {/* 🌾 HERO SECTION */}
      <section
        className="relative flex flex-col items-center justify-center text-center bg-cover bg-center min-h-[60vh] px-6"
        style={{
          backgroundImage: "url('/images/ab.jpg')",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-green-900/70"></div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-3xl text-white"
        >
          <h1 className="text-1xl sm:text-5xl font-extrabold mb-3 leading-tight">
            About <span className="text-yellow-400">GSA Farmers Market</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-100 mb-4">
            A digital hub transforming African agriculture — empowering farmers, connecting buyers, and building a sustainable food future.
          </p>
        </motion.div>
      </section>

      {/* 🌱 OUR STORY */}
      <section className="py-10 bg-green-50 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl font-bold text-green-800 mb-3">Our Story</h2>
            <p className="text-gray-600 mb-4 text-sm">
              GSA Farmers Market began as a small initiative to connect local farmers to nearby markets. 
              Over time, it evolved into a fully digital ecosystem — helping farmers reach national and global buyers.
            </p>
            <p className="text-gray-600 text-sm">
              We believe technology is the seed of change. Through data-driven farming, e-commerce, and fair trade,
              we’re cultivating a future where no farmer is left behind.
            </p>
          </motion.div>

          <motion.img
            src="/images/story.jpeg"
            alt="Farmers"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="rounded-xl shadow-md w-full h-[250px] object-cover"
          />
        </div>
      </section>

      {/* 🌍 MISSION & VISION */}
      <section className="py-8 bg-white px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 text-center">
          {[
            {
              icon: Target,
              title: "Our Mission",
              text: "Empowering farmers through technology, access to markets, and sustainability.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              text: "Building Africa’s most trusted agricultural network for fair trade.",
            },
            {
              icon: BookOpen,
              title: "Our Goal",
              text: "Merging traditional farming with modern digital solutions.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 40 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
              className="bg-green-50 p-6 rounded-xl shadow border border-green-100"
            >
              <item.icon className="text-green-600 w-10 h-10 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-green-800 mb-1">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🌿 CORE VALUES */}
      <section className="py-10 bg-green-50 px-6">
        <div className="max-w-6xl mx-auto text-center mb-10">
          <h2 className="text-2xl font-bold text-green-800 mb-2">Our Core Values 🌾</h2>
          <p className="text-gray-600 text-sm max-w-3xl mx-auto">
            GSA Farmers Market is built on strong principles that guide our mission and impact every field.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            {
              icon: ShieldCheck,
              title: "Integrity",
              text: "We ensure transparency and fairness in every transaction.",
            },
            {
              icon: Handshake,
              title: "Community",
              text: "We grow together by fostering collaboration and trust.",
            },
            {
              icon: Globe,
              title: "Sustainability",
              text: "Our practices protect the planet for future generations.",
            },
            {
              icon: Star,
              title: "Excellence",
              text: "We strive for quality in service, technology, and results.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-xl shadow border border-green-100"
            >
              <item.icon className="text-green-600 w-10 h-10 mx-auto mb-3" />
              <h3 className="text-md font-semibold text-green-800 mb-1">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 👨‍🌾 MEET OUR FARMERS */}
      <section className="py-10 bg-gradient-to-b from-green-100 via-white to-green-50 px-6 text-center">
        <h2 className="text-2xl font-bold text-green-800 mb-6">Meet Our Farmers 👨‍🌾</h2>
        <div className="relative max-w-3xl mx-auto h-[260px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <img
                src={farmers[index].image}
                alt={farmers[index].name}
                className="w-20 h-20 rounded-full border-4 border-green-500 mb-3 object-cover"
              />
              <h3 className="text-lg font-semibold text-green-800">
                {farmers[index].name}
              </h3>
              <p className="text-green-600 font-medium text-sm">
                {farmers[index].role}
              </p>
              <p className="text-gray-500 italic text-xs">{farmers[index].location}</p>
              <p className="text-gray-700 text-sm max-w-xl mx-auto px-4 mt-2">
                “{farmers[index].text}”
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 🌾 CTA SECTION */}
      <section className="bg-green-700 py-2 px-4 text-center text-white">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl font-bold mb-2"
        >
          Join the GSA Movement 🌍
        </motion.h2>
        <p className="text-gray-200 text-sm max-w-xl mx-auto mb-4">
          Whether you’re a farmer, buyer, or partner — GSA Farmers Market is your gateway 
          to a better, greener, and more connected agricultural future.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="bg-yellow-400 text-green-900 px-6 py-2 rounded-full font-semibold shadow-md hover:bg-yellow-300 transition"
        >
          Join Us Today →
        </motion.button>
      </section>
    </div>
  );
}

export default About;
