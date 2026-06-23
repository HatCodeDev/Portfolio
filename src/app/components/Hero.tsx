"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import LiquidCanvasBg from "./LiquidCanvasBg";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { y: 25, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 14
    }
  }
};

const orbBgVariants: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      bounce: 0,
      duration: 0.8,
      delay: 0.2
    }
  }
};

const orbRingVariants: Variants = {
  hidden: { y: 40, opacity: 0, scale: 1.03 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1.03,
    transition: {
      type: "spring",
      stiffness: 70,
      damping: 14,
      delay: 0.28
    }
  }
};

const orbImageVariants: Variants = {
  hidden: { y: 50, x: "-50%", opacity: 0 },
  visible: {
    y: 0,
    x: "-50%",
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 55,
      damping: 13,
      delay: 0.35
    }
  }
};



export default function Hero() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-bg">
      {/* Hero Section */}
      <main className="flex-1 flex flex-col justify-between px-6 pt-24 pb-12 md:pt-28 md:pb-8">
        {/* Main Presentation Content Wrapper */}
        <div className="flex-1 flex items-center justify-center w-full">
          <section
            aria-label="Presentación"
            className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 items-center"
          >
            {/* Left — Identity */}
            <motion.div
              className="flex flex-col items-center md:items-start gap-4 text-center md:text-left"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300"
                variants={itemVariants}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                Buscando prácticas profesionales
              </motion.div>

              <motion.h1
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight"
                variants={itemVariants}
              >
                Misael Reynoso
              </motion.h1>

              <motion.p
                className="text-zinc-400 flex items-center gap-2 text-sm"
                variants={itemVariants}
              >
                <svg
                  className="w-4 h-4 text-brand-accent shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Basado en Puebla, México
              </motion.p>
            </motion.div>

            {/* Center — Profile Orb */}
            <div className="flex justify-center order-first md:order-none">
              <div
                className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[480px] lg:h-[480px] aspect-square rounded-full"
              >
                {/* Layer 1 (back): Circle with animated canvas — scales up */}
                <motion.div
                  className="absolute inset-0 rounded-full overflow-hidden"
                  variants={orbBgVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <LiquidCanvasBg />
                </motion.div>

                {/* Layer 2: Outer decorative ring — slides up */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 pointer-events-none"
                  style={{ borderColor: "#fb4566" }}
                  variants={orbRingVariants}
                  initial="hidden"
                  animate="visible"
                  aria-hidden="true"
                />

                {/* Layer 3: Profile picture overlapping/overflowing the circle — slides up */}
                <motion.div
                  className="absolute bottom-[-11%] left-1/2 w-[108%] h-[108%] max-w-none pointer-events-none"
                  variants={orbImageVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <Image
                    src="/profile_ultimo.png"
                    alt="Misael Reynoso"
                    width={800}
                    height={800}
                    className="w-full h-full object-cover"
                    priority
                  />
                </motion.div>
              </div>
            </div>

            {/* Right — Role */}
            <motion.div
              className="flex flex-col items-center md:items-end gap-2 text-center md:text-right"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.span
                className="text-zinc-500 text-xs font-semibold uppercase tracking-widest"
                variants={itemVariants}
              >
                Rol actual
              </motion.span>
              <motion.h2
                className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight"
                variants={itemVariants}
              >
                Software{" "}
                <br className="hidden md:inline" />{" "}
                Engineering{" "}
                <br className="hidden md:inline" />{" "}
                Student
              </motion.h2>
            </motion.div>
          </section>
        </div>

        {/* Social Links Divider Section */}
        <div className="w-full max-w-6xl mx-auto mt-20 md:mt-13 pb-8 md:pb-10 flex items-center gap-8 relative z-10">
          <div className="flex-1 h-[3px] bg-zinc-800" />
          <div className="flex items-center gap-7 text-zinc-400">
            <motion.a
              href="https://www.linkedin.com/in/misael-reynoso-aguayo"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-accent transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-brand-accent rounded-sm p-1"
              whileHover={{ scale: 1.15, rotate: -8 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 350, damping: 15 }}
              aria-label="LinkedIn"
            >
              <svg className="w-9 h-9 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </motion.a>
            <motion.a
              href="https://github.com/HatCodeDev"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-accent transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-brand-accent rounded-sm p-1"
              whileHover={{ scale: 1.15, rotate: -8 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 350, damping: 15 }}
              aria-label="GitHub"
            >
              <svg className="w-9 h-9 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.197 22 16.44 22 12.017 22 6.484 17.522 2 12 2z" />
              </svg>
            </motion.a>
            <motion.a
              href="mailto:misael.reynoso.aguayo@gmail.com"
              className="hover:text-brand-accent transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-brand-accent rounded-sm p-1"
              whileHover={{ scale: 1.15, rotate: -8 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 350, damping: 15 }}
              aria-label="Correo"
            >
              <svg className="w-9 h-9 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </motion.a>
          </div>
        </div>
      </main>
    </div>
  );
}

