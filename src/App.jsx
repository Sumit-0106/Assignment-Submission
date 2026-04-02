import React, { useState } from "react";
import { motion } from "framer-motion";

// Container
const Container = ({ children }) => (
  <div className="max-w-6xl mx-auto px-4 md:px-8">{children}</div>
);

// NavLink
const NavLink = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`relative text-sm font-medium transition ${
      active ? "text-white" : "text-gray-300 hover:text-white"
    }`}
  >
    {label}
    <span
      className={`absolute left-0 -bottom-1 h-[2px] bg-white transition-all duration-300 ${
        active ? "w-full" : "w-0"
      }`}
    ></span>
  </button>
);

// Navbar
const Navbar = ({ dark, setDark }) => {
  const [active, setActive] = useState("Home");

  return (
    <div
      className={`sticky top-0 z-50 ${dark ? "bg-black" : "bg-white shadow"}`}
    >
      <Container>
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-2">
            <img src="/logo.png" className="w-8 h-8" />
            <h1
              className={`font-bold text-xl ${dark ? "text-white" : "text-black"}`}
            >
              Brand
            </h1>
          </div>

          <div className="hidden md:flex gap-8 items-center">
            {["Home", "About", "Services", "Contact"].map((item) => (
              <NavLink
                key={item}
                label={item}
                active={active === item}
                onClick={() => setActive(item)}
              />
            ))}

            <button
              onClick={() => setDark(!dark)}
              className="px-3 py-1 rounded-full border text-sm"
            >
              {dark ? "☀️" : "🌙"}
            </button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black px-5 py-2 rounded-full text-sm"
            >
              Get Started
            </motion.button>
          </div>
        </div>
      </Container>
    </div>
  );
};

// Hero Section
const Hero = ({ dark }) => (
  <div
    className={`relative py-24 text-center ${dark ? "text-white" : "text-black"}`}
    style={{
      backgroundImage: "url('/bg.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <div
      className={`absolute inset-0 ${dark ? "bg-black/70" : "bg-white/60"}`}
    ></div>

    <div className="relative z-10 max-w-2xl mx-auto px-4">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-2xl md:text-4xl font-extrabold text-center leading-tight tracking-wide"
      >
        The thinkers and doers were{" "}
        <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          changing
        </span>{" "}
        the status quo
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-sm md:text-base text-gray-300 text-center"
      >
        Tomorrow should be better than today
      </motion.p>
    </div>
  </div>
);

// Info Section
const InfoSection = ({ dark }) => (
  <div className={`py-16 ${dark ? "bg-black text-white" : "bg-white"}`}>
    <Container>
      <div className="grid md:grid-cols-2 gap-8">
        {[1, 2].map((_, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`${dark ? "bg-gray-800" : "bg-gray-100"} p-6 rounded-xl`}
          >
            <h3 className="font-semibold">
              Tomorrow should be better than today
            </h3>
            <p className="text-gray-400">We help businesses grow faster.</p>
          </motion.div>
        ))}
      </div>
    </Container>
  </div>
);

// Services
const Services = ({ dark }) => (
  <div className={`py-16 ${dark ? "bg-black text-white" : "bg-white"}`}>
    <Container>
      <h2 className="text-3xl font-bold mb-6">What we can offer you!</h2>

      <div
        className={`${dark ? "bg-gray-800" : "bg-white"} shadow rounded-xl p-6`}
      >
        {[
          "Collaboration & partnership",
          "Top tier service",
          "Digital confidence",
        ].map((item, i) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2 }}
            className="flex justify-between border-b py-4"
          >
            <span>{item}</span>
            <span>→</span>
          </motion.div>
        ))}
      </div>
    </Container>
  </div>
);

// Testimonials
const Testimonials = ({ dark }) => (
  <div
    className={`py-16 text-center ${dark ? "bg-gray-900 text-white" : "bg-gray-50"}`}
  >
    <h2 className="text-3xl font-bold mb-6">What our customer says</h2>

    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`${dark ? "bg-gray-800" : "bg-white"} max-w-xl mx-auto p-6 rounded-xl shadow`}
    >
      <p>"Amazing service and support!"</p>
      <h4 className="mt-4 font-semibold">Client</h4>
    </motion.div>
  </div>
);

// Newsletter
const Newsletter = ({ dark }) => (
  <div
    className={`py-16 text-center ${dark ? "bg-black text-white" : "bg-green-100"}`}
  >
    <div className="flex justify-center mb-4">
      <img src="/logo.png" className="w-10 h-10" />
    </div>

    <h2 className="text-3xl font-bold">Subscribe to our newsletter</h2>

    <div className="mt-6 flex flex-col md:flex-row gap-4 justify-center">
      <input
        className="px-4 py-3 rounded-full border"
        placeholder="Enter email"
      />

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="bg-white text-black px-6 py-3 rounded-full"
      >
        Subscribe
      </motion.button>
    </div>
  </div>
);

// Main App
export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "bg-black" : "bg-white"}>
      <Navbar dark={dark} setDark={setDark} />
      <Hero dark={dark} />
      <InfoSection dark={dark} />
      <Services dark={dark} />
      <Testimonials dark={dark} />
      <Newsletter dark={dark} />
    </div>
  );
}
