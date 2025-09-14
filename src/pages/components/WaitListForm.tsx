"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaXTwitter, FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa6";

export default function WaitlistForm() {
  const [form, setForm] = useState({ name: "", email: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", form);
    // TODO: connect to backend (Supabase, Firebase, Google Sheets, etc.)
    setForm({ name: "", email: "" });
  };

  return (
    <section className="py-20 bg-gradient-to-b  from-gray-900 via-gray-800 to-gray-900 text-center rounded-2xl">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-lg mx-auto px-6"
      >
        {/* Logo (replace with Oryva logo if available) */}
        <div className="flex justify-center mb-6">
          <span className="text-5xl">✨</span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl font-bold text-white mb-4">
          Join the waitlist for <span className="text-green-500">Oryva</span>
        </h2>
        <p className="text-gray-300 mb-8">
          Stay informed about our latest updates
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            className="w-full p-3 rounded-lg border border-gray-600 bg-gray-800 text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            className="w-full p-3 rounded-lg border border-gray-600 bg-gray-800 text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <motion.button
            type="submit"
            className="w-full bg-white text-gray-900  font-semibold py-3 rounded-lg shadow-md hover:opacity-90 transition"
          >
            Join the waitlist
          </motion.button>
        </form>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-8 text-gray-400">
          <a href="#"><FaXTwitter size={22} /></a>
          <a href="#"><FaFacebook size={22} /></a>
          <a href="#"><FaInstagram size={22} /></a>
          <a href="#"><FaLinkedin size={22} /></a>
          <a href="#"><FaYoutube size={22} /></a>
        </div>
      </motion.div>
    </section>
  );
}
