"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Head from "next/head";
import Testimonials from "./components/Testimonials";
import Countdown from "./components/Countdown";
import WaitlistForm from "./components/WaitListForm";
import Hero from "./components/Hero";
import { useTheme } from "next-themes";

export default function Home() {
  const {theme, setTheme} = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => setMounted(true), []);
  const [progress, setProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [success, setSuccess] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Scroll progress + scroll-to-top toggle
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (scrollTop / docHeight) * 100;
      setProgress(scrolled);
      setShowScrollTop(scrollTop > 200);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // const toggleTheme = () => {
  //   setTheme(theme === "dark" ? "light" : "dark");
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("New signup:", { name, email });
    setSuccess(true);
    setName("");
    setEmail("");
  };

  return (
    <div className= "bg-gradient-to-b from-gray-900 dark:via-gray-800 dark:to-gray-900 text-white font-inter min-h-screen"
    // {theme === "dark" ? "bg-gray-900 text-white font-inter" : "bg-gradient-to-b from-white via-blue-50 to-blue-100 text-gray-900 font-inter sm:"}
    >
      {/* <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </Head> */}

      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-300">
        <motion.div
          className="h-1 bg-blue-600"
          style={{ width: `${progress}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: "easeOut", duration: 0.2 }}
        />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 bg-opacity-70 backdrop-blur-md z-50 border-b border-gray-700">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <motion.h1
            className="text-2xl font-bold"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Oryva
          </motion.h1>
          {mounted && (
            <button
            onClick={()=> setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-lg hover:bg-gray-700 transition"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          )}
          
        </nav>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6">
        <Hero/>
        

      <motion.div
        className="min-w-screen text-gray-900 p-6 rounded-2xl shadow-2xl md:my-10"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >

            {/* <Testimonials /> */}
      <      Countdown />
      </motion.div>
     


        {/* Waitlist Form */}
        <motion.div
          className="min-w-screen p-6 rounded-2xl shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <WaitlistForm />
        </motion.div>
      </section>

      {/* Scroll-to-top button */}
      {showScrollTop && (
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          ⬆️
        </motion.button>
      )}

      {/* Footer */}
      <footer className="py-6 text-center border-t border-gray-700">
        <p className="text-sm">
          © {new Date().getFullYear()} Oryva — Fintech for Good
        </p>
      </footer>
    </div>
  );
}
