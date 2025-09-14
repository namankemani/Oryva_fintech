"use client";
import { motion } from "framer-motion";

const logos = [
  "https://upload.wikimedia.org/wikipedia/commons/a/ab/Logo_TechCrunch.svg",
  "https://upload.wikimedia.org/wikipedia/commons/6/62/Y_Combinator_logo.png",
  "https://upload.wikimedia.org/wikipedia/commons/5/5a/Crunchbase_logo.png",
  "https://upload.wikimedia.org/wikipedia/commons/3/33/Forbes_logo.svg",
];

export default function SocialProof() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-gray-600 dark:text-gray-300 uppercase tracking-widest mb-8"
        >
          Featured In
        </motion.h2>
        <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
          {logos.map((logo, i) => (
            <motion.img
              key={i}
              src={logo}
              alt="logo"
              className="h-10"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
