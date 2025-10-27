import React from "react";
import { Link } from "react-router-dom";
import { LazyMotion, domAnimation, m } from "framer-motion";
import { Zap, Palette, Plug, Leaf, Tractor, Recycle, Users } from "lucide-react";

function HomePage() {
  const featureVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const testimonialVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  };

  return (
    <LazyMotion features={domAnimation}>
      <div className="bg-white text-gray-800 flex flex-col">

        {/* 🌾 HERO SECTION */}
        <section
          className="relative flex flex-col items-center justify-center text-center bg-cover bg-center min-h-[20vh] md:min-h-[80vh] py-12 px-4 md:px-6"
          style={{
            backgroundImage: "url('/images/farm.jpg')",
            // Removed 'backgroundAttachment: fixed' for better performance
          }}
        >
          <div className="absolute inset-0 bg-green-900/70 mix-blend-multiply"></div>

          <m.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-3xl text-white"
          >
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-3 leading-tight drop-shadow-lg">
              <span className="text-yellow-400">GSA </span>
              Mini Farmers Market: <br />
              <span className="text-green-200">The Solution</span> For Tomorrow’s Agriculture
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-gray-100 mb-6">
              Welcome to{" "}
              <span className="font-semibold text-yellow-300">GSA Mini Farmers Market</span>,
              where we cultivate innovation and sustainability. Explore the freshest farm produce,
              expert insights, and community-driven growth.
            </p>

            <Link
              to="/about"
              className="bg-yellow-400 text-green-900 px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-yellow-300 transition duration-300"
            >
              Get Started Now →
            </Link>
          </m.div>
        </section>

        {/* 🌱 ABOUT SECTION */}
        <section className="py-7 bg-gray-50 px-4 md:px-3">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
            <m.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } }}
              className="flex justify-center"
            >
              <img
                loading="lazy"
                src="/images/about.jpg"
                alt="Farmers Working"
                className="rounded-2xl shadow-lg w-full max-w-md"
              />
            </m.div>

            <m.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={featureVariants}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-4">Our Latest Features</h2>
              <p className="text-gray-600 mb-5 text-base md:text-lg">
                At GSA Farmers Market, we believe that agriculture is more than just growing food — it’s growing people, communities, and a sustainable future.
              </p>

              <div className="space-y-6">
                {[
                  { icon: <Zap className="text-green-700 w-6 h-6" />, title: "Fresh from Our Fields", text: "Every product in our market comes from trusted local farms that care for the soil and crops." },
                  { icon: <Palette className="text-green-700 w-6 h-6" />, title: "Natural Freshing — Helping You Grow More", text: "We go beyond selling produce — we help farmers grow better. Our services include advice, modern tools, and insights." },
                  { icon: <Plug className="text-green-700 w-6 h-6" />, title: "Easy Integration", text: "At GSA Mini Farmers Market, we make it simple for farmers to connect their daily operations with digital tools." },
                ].map((item, idx) => (
                  <m.div key={idx} variants={featureVariants} className="flex items-start gap-4">
                    <div className="bg-green-100 p-3 rounded-xl">{item.icon}</div>
                    <div>
                      <h3 className="font-semibold text-lg text-green-700">{item.title}</h3>
                      <p className="text-gray-600 text-sm md:text-base">{item.text}</p>
                    </div>
                  </m.div>
                ))}
              </div>
            </m.div>
          </div>
        </section>

        {/* 🚜 OUR PRODUCTS SHOWCASE */}
        <section className="py-16 bg-white px-4 md:px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-green-800 mb-10">Our Farm Products</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
              {[
                { name: "Organic Vegetables", img: "/images/Vegetables.jpg" },
                { name: "Fresh Fruits", img: "/images/fruits.jpg" },
                { name: "Grains & Pulses", img: "/images/Grains.jpg" },
                { name: "Dairy Products", img: "/images/milk.jpg" },
                { name: "Herbs & Spices", img: "/images/Herbs.jpg" },
                { name: "Honey & Natural Products", img: "/images/Honey.jpg" },
              ].map((product, index) => (
                <m.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="rounded-xl overflow-hidden shadow-lg bg-gray-50 hover:shadow-xl transition"
                >
                  <img
                    loading="lazy"
                    src={product.img}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-lg text-green-700">{product.name}</h3>
                  </div>
                </m.div>
              ))}
            </div>
          </div>
        </section>

        {/* 💡 WHY CHOOSE US */}
        <section className="py-16 bg-green-50 px-4 md:px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-green-800 mb-8">Why Choose GSA Market?</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: <Tractor className="w-10 h-10 text-green-700" />, title: "Modern Tools", text: "We provide access to smart agri-tech solutions." },
                { icon: <Leaf className="w-10 h-10 text-green-700" />, title: "Eco-Friendly", text: "Our farming methods prioritize soil health and sustainability." },
                { icon: <Users className="w-10 h-10 text-green-700" />, title: "Farmer Community", text: "Join a growing network of innovative and motivated farmers." },
                { icon: <Recycle className="w-10 h-10 text-green-700" />, title: "Sustainable Growth", text: "We focus on circular economy models for zero waste." },
              ].map((item, idx) => (
                <m.div
                  key={idx}
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 40 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg"
                >
                  <div className="flex justify-center mb-3">{item.icon}</div>
                  <h3 className="font-semibold text-lg text-green-700">{item.title}</h3>
                  <p className="text-gray-600 text-sm mt-2">{item.text}</p>
                </m.div>
              ))}
            </div>
          </div>
        </section>

        {/* 🌍 SUSTAINABILITY & IMPACT */}
        <section className="py-16 bg-green-800 text-white px-4 md:px-6 text-center">
          <m.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="max-w-5xl mx-auto"
          >
            <h2 className="text-3xl font-bold mb-4 text-yellow-400">Our Sustainability Promise</h2>
            <p className="text-lg mb-6 text-green-100">
              GSA Farmers Market is deeply committed to protecting our planet. We implement water-efficient irrigation, crop rotation, and organic farming
              to reduce carbon footprint and preserve biodiversity.
            </p>
            <Link
              to="/sustainability"
              className="bg-yellow-400 text-green-900 px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition"
            >
              Discover Our Impact →
            </Link>
          </m.div>
        </section>

        {/* 👩‍🌾 TESTIMONIALS */}
        <section className="bg-white py-16 px-4 md:px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-10 text-green-800">What Our Farmers Say</h2>
            <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Maryan Ali", role: "Local Farmer", image: "/images/farmer1.jpg", text: "The GSA Market transformed how I sell my produce. I reach more buyers and get fair prices every season." },
                { name: "Aisha Omar", role: "Organic Grower", image: "/images/farmer2.jpg", text: "A truly modern farming experience — simple to use and built for smallholder farmers like me." },
                { name: "Sahara", role: "Agribusiness Owner", image: "/images/farmer3.jpg", text: "I can track sales, view analytics, and engage customers — all in one place. Highly recommend it!" },
              ].map((farmer, idx) => (
                <m.div
                  key={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={testimonialVariants}
                  className="bg-green-800 rounded-2xl p-6 shadow-lg text-white hover:scale-105 transition-transform"
                >
                  <img
                    loading="lazy"
                    src={farmer.image}
                    alt={farmer.name}
                    className="w-16 h-16 rounded-full mx-auto mb-3 border-2 border-yellow-400 object-cover"
                  />
                  <h3 className="text-lg font-semibold mb-1">{farmer.name}</h3>
                  <p className="text-yellow-200 text-sm mb-2">{farmer.role}</p>
                  <p className="text-gray-100 italic text-sm md:text-base">{farmer.text}</p>
                </m.div>
              ))}
            </div>
          </div>
        </section>

        {/* 📈 JOIN OUR COMMUNITY */}
        <section className="bg-yellow-400 py-16 px-4 text-center text-green-900">
          <m.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-bold mb-4">Join Our Growing Community</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              Be part of the future of agriculture. Whether you’re a farmer, buyer, or sustainability advocate — GSA Market welcomes you.
            </p>
            <Link
              to="/signup"
              className="bg-green-800 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition"
            >
              Join Us Today →
            </Link>
          </m.div>
        </section>

      </div>
    </LazyMotion>
  );
}

export default HomePage;

