"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Experiencia", href: "#experiencia" },
    { label: "Proyectos", href: "#proyectos" },
    { label: "Sobre Mi", href: "#sobre-mi" },
    { label: "Contacto", href: "mailto:misael.reynoso.aguayo@gmail.com" },
  ];

  return (
    <nav
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
      aria-label="Navegación principal"
    >
      <motion.div
        initial={{
          y: -80,
          height: 54,
          opacity: 0,
        }}
        animate={{
          y: 0,
          height: isOpen ? "auto" : 54,
          opacity: 1,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 25,
        }}
        className="w-[280px] bg-white/95 border border-zinc-200/80 shadow-[0_12px_40px_rgba(0,0,0,0.12)] backdrop-blur-md overflow-hidden rounded-[20px] flex flex-col p-2 text-zinc-950 pointer-events-auto"
      >
        {/* Header: Logo and Toggle button */}
        <div className="flex items-center justify-between w-full h-[38px] px-3 shrink-0">
          <div>
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="text-base font-extrabold tracking-tight text-zinc-950 hover:text-brand-accent transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-zinc-950 rounded-md"
            >
              Misael R.
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            className="w-9 h-9 rounded-xl bg-zinc-950 hover:bg-zinc-900 text-white flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 cursor-pointer transition-all active:scale-95 shrink-0"
          >
            {isOpen ? (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="2" />
                <circle cx="5" cy="12" r="2" />
                <circle cx="19" cy="12" r="2" />
              </svg>
            )}
          </button>
        </div>

        {/* Navigation list wrapper (always rendered, height/opacity animated) */}
        <motion.div
          animate={{
            opacity: isOpen ? 1 : 0,
            y: isOpen ? 0 : -10,
          }}
          transition={{
            duration: 0.2,
            ease: "easeInOut",
          }}
          className="w-full flex flex-col px-1 pb-1"
          style={{
            pointerEvents: isOpen ? "auto" : "none",
            visibility: isOpen ? "visible" : "hidden",
          }}
        >
          <div className="h-[1px] bg-zinc-100 w-full my-3 shrink-0" />
          <ul className="flex flex-col gap-2 w-full">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  tabIndex={isOpen ? 0 : -1}
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center py-2.5 px-4 rounded-xl bg-zinc-950 text-zinc-100 hover:bg-zinc-900 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 font-bold text-sm active:scale-[0.98]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </nav>
  );
}
