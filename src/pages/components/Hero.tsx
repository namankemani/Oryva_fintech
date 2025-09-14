"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  const scrollToWaitlist = () => {
    const element = document.getElementById("waitlist");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative my-15 flex flex-col justify-center items-center text-center  ">
      {/* Headline */}
      <motion.h2
        className="text-4xl md:text-6xl font-extrabold mb-6 text-white"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Democratizing Capital Growth <br />
        with <span className="text-green-500">AI</span>
      </motion.h2>

      {/* Subheading */}
      <motion.p
        className="max-w-2xl text-lg mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                Oryva is a fintech startup focused on democratizing capital growth through
                AI-driven automated trading systems. We aim to provide an accessible,
                ethical, and transparent platform for users to grow their capital, with
                a core mission to generate profits that fund humanitarian causes —
                starting with children in war zones and developing countries.
              </motion.p>

      {/* Buttons */}
      <div className="flex gap-4">
        <motion.button
          onClick={scrollToWaitlist}
          className="px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-lg hover:opacity-90 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Join the waitlist →
        </motion.button>

        <motion.button
          className="px-6 py-3 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 font-semibold shadow-md border hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link href="/partner">
          For Partners
          </Link>
          
        </motion.button>
      </div>
    </section>
  );
}
