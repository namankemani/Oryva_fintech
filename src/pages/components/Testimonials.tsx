"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Oryva’s mission to link profits with humanitarian impact is inspiring.",
    name: "Sarah K.",
    title: "Early Supporter",
  },
  {
    quote: "Finally, a fintech platform that’s transparent and ethical.",
    name: "James L.",
    title: "Beta Waitlist Member",
  },
  {
    quote: "I joined because I believe in Oryva’s vision for children in need.",
    name: "Priya S.",
    title: "Investor & Advocate",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12">
          What People Say
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gray-100 dark:bg-gray-700 p-6 rounded-2xl shadow-md"
            >
              <p className="italic text-gray-700 dark:text-gray-200 mb-4">
                “{t.quote}”
              </p>
              <h4 className="font-semibold text-gray-900 dark:text-white">
                {t.name}
              </h4>
              <span className="text-sm text-gray-500 dark:text-gray-300">
                {t.title}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
