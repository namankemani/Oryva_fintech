"use client";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900 text-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto px-6"
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          About Oryva
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          Oryva is a fintech startup focused on democratizing capital growth
          through AI-driven automated trading systems. Our mission is not only
          to help people grow their wealth in an ethical and transparent way,
          but also to direct profits toward humanitarian causes — starting with
          children in war zones and developing countries.
        </p>
      </motion.div>
    </section>
  );
}
