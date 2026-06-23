"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import LiquidCanvasBg from "./LiquidCanvasBg";

const titleVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 70, damping: 14 }
  }
};

const leftVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 60, damping: 14, delay: 0.1 }
  }
};

const rightVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 60, damping: 14, delay: 0.25 }
  }
};

export default function AboutMe() {
  return (
    <section id="sobre-mi" className="w-full max-w-6xl mx-auto px-6 py-20 scroll-mt-12">
      {/* Title */}
      <motion.h2
        variants={titleVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        className="text-3xl md:text-4xl font-extrabold text-white tracking-tight text-left mb-12"
      >
        Sobre Mí
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1.8fr] gap-12 md:gap-16 items-center">
        {/* Left Column (Image) */}
        <motion.div
          variants={leftVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex justify-center md:justify-start w-full"
        >
          <div className="relative w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 aspect-square rounded-full">
            {/* Layer 1 (back): Circle with animated canvas */}
            <div className="absolute inset-0 rounded-full overflow-hidden">
              <LiquidCanvasBg />
            </div>

            {/* Layer 2: Outer decorative ring */}
            <div
              className="absolute inset-0 rounded-full border-2 pointer-events-none"
              style={{ borderColor: "#fb4566", transform: "scale(1.03)" }}
              aria-hidden="true"
            />

            {/* Layer 3: Profile picture */}
            <div className="absolute bottom-[-10%] inset-0 pointer-events-none select-none">
              <Image
                src="/aboutme.png"
                alt="Misael Reynoso"
                fill
                className="object-cover pointer-events-none"
                draggable="false"
                priority
              />
            </div>
          </div>
        </motion.div>

        {/* Right Column (Text) */}
        <motion.div
          variants={rightVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col justify-center"
        >
          <p className="text-zinc-400 text-base leading-relaxed mb-5 last:mb-0">
            Soy un desarrollador de software (próximo a graduarme de Ing. en Sistemas) enfocado en la construcción de herramientas web y la automatización de procesos operativos usando el ecosistema React/TypeScript y Laravel.
          </p>
          <p className="text-zinc-400 text-base leading-relaxed mb-5 last:mb-0">
            A diferencia de un perfil puramente académico, ya cuento con experiencia integrando soluciones en entornos reales. He liderado la digitalización de procesos institucionales y el desarrollo de automatizaciones que han reducido los tiempos de administración en más de un 50%, integrando flujos con herramientas de IA y plataformas corporativas.
          </p>
          <p className="text-zinc-400 text-base leading-relaxed mb-5 last:mb-0">
            Fuera del código, he impulsado el ecosistema tecnológico local como organizador en el Google Developer Group (GDG) Puebla, coordinando talleres de Cloud y Blockchain.
          </p>
          <p className="text-zinc-400 text-base leading-relaxed mb-5 last:mb-0">
            Actualmente busco prácticas profesionales donde pueda enfrentarme a retos reales de desarrollo, aportar código a producción desde las primeras semanas y seguir escalando mis habilidades técnicas junto a un equipo experimentado.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
