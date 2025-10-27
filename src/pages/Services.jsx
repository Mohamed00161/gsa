import React from "react";
import { motion } from "framer-motion";
import { Truck, Leaf, Users, ShoppingBag, PhoneCall, Package } from "lucide-react";

function Services() {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* 🌾 Hero Section */}
      <section
        className="relative flex items-center justify-center text-center bg-cover bg-center min-h-[80vh]"
        style={{
          backgroundImage: "url('/images/service.jpg')", // ✅ place this in public/images
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-green-900/70 mix-blend-multiply"></div>
        <div className="relative z-10 text-white px-6 max-w-3xl">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-5xl text-yellow-400 font-extrabold mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-lg text-gray-100"
          >
            From farm to table, we provide services that make your food journey
            seamless, fresh, and sustainable.
          </motion.p>
        </div>
      </section>

      {/* 🌿 Service Cards */}
      <section className="py-20 px-6 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-green-700 mb-12">
          What We Offer
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              icon: <ShoppingBag className="w-12 h-12 text-green-600 mb-4" />,
              title: "Farm-to-Home Deliveries",
              desc: "Enjoy fresh, organic produce delivered straight from local farms to your doorstep.",
            },
            {
              icon: <Leaf className="w-12 h-12 text-green-600 mb-4" />,
              title: "Sustainable Practices",
              desc: "We champion eco-friendly methods that preserve nature and boost healthy farming.",
            },
            {
              icon: <Users className="w-12 h-12 text-green-600 mb-4" />,
              title: "Farmer Empowerment",
              desc: "Supporting small-scale farmers with fair trade, technology, and training.",
            },
            {
              icon: <Truck className="w-12 h-12 text-green-600 mb-4" />,
              title: "Fast & Reliable Logistics",
              desc: "Timely, efficient, and secure delivery network connecting farms to consumers.",
            },
            {
              icon: <Package className="w-12 h-12 text-green-600 mb-4" />,
              title: "Wholesale Partnerships",
              desc: "Partner with us for bulk produce sourcing and community supply chain projects.",
            },
            {
              icon: <PhoneCall className="w-12 h-12 text-green-600 mb-4" />,
              title: "24/7 Support",
              desc: "Dedicated support team ensuring smooth order, delivery, and customer service.",
            },
          ].map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition"
            >
              {service.icon}
              <h3 className="text-2xl font-semibold text-green-700 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🚚 Delivery Section */}
      <section className="bg-white-700 text-green py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto px-6"
        >
          <h2 className="text-4xl font-bold mb-6">Swift Delivery System</h2>
          <p className="text-lg text-black-200 mb-5">
            GSA Farmers Market connects you directly with farms near you. Our
            logistics network ensures produce reaches you within hours of
            harvest — fresh, crisp, and ready for your kitchen.
          </p>

          <img
            src="/images/truck.jpeg"
            alt="Farm Delivery Truck"
            className="mx-auto rounded-2xl shadow-lg w-full max-w-3xl"
          />
        </motion.div>
      </section>

      {/* 🌎 Sustainability Section */}
      <section className="py-20 px-6 bg-gray-100 text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl font-bold text-green-700 mb-6"
        >
          Our Commitment to a Greener Future
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="max-w-3xl mx-auto text-gray-600 mb-10"
        >
          We integrate sustainable energy, water conservation, and eco-friendly
          transport into every stage of our supply chain — ensuring that every
          product you receive contributes to a healthier planet.
        </motion.p>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex flex-wrap justify-center gap-6"
        >
          <div className="bg-white p-6 rounded-2xl shadow-md w-72">
            <Leaf className="w-10 h-10 text-green-600 mb-3 mx-auto" />
            <h3 className="font-semibold text-green-700 mb-2">Organic Farming</h3>
            <p className="text-gray-600 text-sm">
              No pesticides. No chemicals. Just pure, natural goodness.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md w-72">
            <Users className="w-10 h-10 text-green-600 mb-3 mx-auto" />
            <h3 className="font-semibold text-green-700 mb-2">
              Community Impact
            </h3>
            <p className="text-gray-600 text-sm">
              We support farmers’ cooperatives and local communities.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md w-72">
            <Truck className="w-10 h-10 text-green-600 mb-3 mx-auto" />
            <h3 className="font-semibold text-green-700 mb-2">Smart Logistics</h3>
            <p className="text-gray-600 text-sm">
              Reducing carbon footprint with optimized transport systems.
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

export default Services;
