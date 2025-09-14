"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Countdown() {
  const targetDate = new Date("2025-11-01T00:00:00").getTime(); // Change launch date here
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0 , secs: 0});
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate - now;
      setTimeLeft({
        days: Math.max(Math.floor(diff / (1000 * 60 * 60 * 24)), 0),
        hours: Math.max(Math.floor((diff / (1000 * 60 * 60)) % 24), 0),
        mins: Math.max(Math.floor((diff / (1000 * 60)) % 60), 0),
        secs: Math.max(Math.floor((diff / 1000) % 60), 0),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <section className="max-w-screen py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto px-6"
      >
        <h2 className="text-3xl font-bold mb-6">Beta Launch Coming Soon</h2>
        <div className="flex justify-center gap-6 md:text-6xl text-4xl font-mono font-extrabold">
          <div>{timeLeft.days}d</div>
          <div>{timeLeft.hours}h</div>
          <div>{timeLeft.mins}m</div>
          <div>{timeLeft.secs}s</div>
        </div>
        <p className="mt-6">Join the waitlist to secure early access 🚀</p>
      </motion.div>
    </section>
  );
}
