"use client";

import { motion, Variants } from "framer-motion";

interface ExperienceItem {
  role: string;
  company: string;
  date: string;
  highlights: { title: string; text: string }[];
  tags: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: "Becario Ingeniería de Software",
    company: "CJU BUAP",
    date: "ago. 2025 -- feb. 2026",
    highlights: [
      {
        title: "Portal Web con Laravel (Full-Stack)",
        text: "Diseñé e implementé un sistema de registro y auditoría de asistencias utilizando Laravel, PHP y MySQL. Digitalicé un proceso 100% manual con generación automática de reportes Excel/PDF, eliminando el papeleo físico y reduciendo el tiempo operativo de administración en un 50%."
      },
      {
        title: "Automatización de Procesos (Power Automate & Integraciones)",
        text: "Desarrollé flujos de trabajo automatizados en Power Automate conectados a Excel y Outlook Calendar para el agendamiento y notificación de citas, logrando disminuir la inasistencia en un 30% y erradicando cuellos de botella en la atención."
      },
      {
        title: "Metodologías Ágiles y Liderazgo",
        text: "Lideré el desarrollo técnico bajo el marco de trabajo Scrum y dirigí la capacitación técnica de 10 colaboradores de la institución, asegurando una transición fluida y exitosa del entorno físico al ecosistema digital."
      }
    ],
    tags: ["Laravel", "PHP", "MySQL", "Power Automate", "Scrum", "Git"]
  },
  {
    role: "Organizador",
    company: "Google Developers Group (GDG) Puebla",
    date: "feb. 2025 -- mar. 2026",
    highlights: [
      {
        title: "Gestión y Coordinación de Eventos Tecnológicos",
        text: "Planifiqué y coordiné eventos locales de tecnología y talleres prácticos enfocados en tecnologías de Google, conectando a estudiantes y profesionales del desarrollo de software en Puebla."
      },
      {
        title: "Mentoría y Facilitación Técnica",
        text: "Impartí talleres y brindé mentoría técnica sobre Git, GitHub, desarrollo web básico y Google Cloud Platform (GCP) a miembros de la comunidad, impulsando el aprendizaje colaborativo."
      },
      {
        title: "Colaboración y Networking",
        text: "Fomenté alianzas con universidades locales e instituciones educativas para expandir el alcance de la comunidad de desarrolladores en la región."
      }
    ],
    tags: ["Git", "GitHub", "GCP", "JavaScript", "Community Management", "Public Speaking"]
  },
  {
    role: "Becario de Programación",
    company: "Universidad Del Valle De Puebla (UVP)",
    date: "may. 2024 -- ago. 2025",
    highlights: [
      {
        title: "Desarrollo Frontend con React & TypeScript",
        text: "Programé componentes de UI reutilizables y modulares empleando React, TypeScript y Tailwind CSS para un sistema de gestión interna (ERP para más de 150 colaboradores). Integré la lógica con APIs REST internas y lideré el lanzamiento controlado de la versión beta para los primeros 100 usuarios activos."
      },
      {
        title: "Modernización y Optimización de Performance",
        text: "Refactoricé sitios universitarios legados basados en HTML/CSS estático hacia arquitecturas dinámicas en Laravel. Optimicé la velocidad de carga en un 20% a través de la implementación de lazy loading de imágenes, minificación de código y optimización del camino de renderizado crítico."
      }
    ],
    tags: ["React", "TypeScript", "Tailwind CSS", "Laravel", "REST APIs", "Git"]
  }
];

const markerVariants: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 10,
      delay: 0.1
    }
  }
};

const rippleVariants: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: [1, 2.2],
    opacity: [0, 0.5, 0],
    transition: {
      scale: {
        duration: 2.2,
        repeat: Infinity,
        ease: "easeOut",
        delay: 0.2
      },
      opacity: {
        duration: 2.2,
        repeat: Infinity,
        ease: "easeOut",
        delay: 0.2
      }
    }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 70,
      damping: 15,
      delay: 0.2
    }
  }
};

const lineVariants: Variants = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  }
};

export default function WorkExperience() {
  return (
    <section id="experiencia" className="w-full max-w-6xl mx-auto px-6 py-20 relative scroll-mt-12">
      {/* Title & CV Download Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: "spring", stiffness: 70, damping: 14 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
          Experiencia Laboral
        </h2>
        <a
          href="/Misael_Reynoso_Aguayo_CV.pdf"
          download
          className="inline-flex items-center gap-2 bg-brand-accent text-white px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-brand-accent/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          aria-label="Descargar currículum de Misael Reynoso en formato PDF"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Descargar CV
        </a>
      </motion.div>

      <div className="relative">
        {/* Spine line */}
        <motion.div
          className="w-[3px] bg-zinc-800 absolute top-2 bottom-2 left-6 -ml-[1.5px]"
          style={{ originY: 0 }}
          variants={lineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        />

        {/* Timeline Rows Container */}
        <div className="space-y-0">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="relative pl-12 md:pl-16 pb-12 last:pb-0"
            >
              {/* Ripple ring under the dot */}
              <motion.div
                variants={rippleVariants}
                className="w-3.5 h-3.5 rounded-full bg-brand-accent absolute left-6 -ml-[7px] top-[9px] z-0 pointer-events-none"
              />

              {/* Main solid dot */}
              <motion.div
                variants={markerVariants}
                className="w-3.5 h-3.5 rounded-full bg-brand-accent absolute left-6 -ml-[7px] top-[9px] z-10 shadow-[0_0_8px_rgba(251,69,102,0.8)]"
              />

              {/* Card */}
              <motion.div
                variants={cardVariants}
                className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-colors duration-300"
              >
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white leading-snug">
                      {exp.role}
                    </h3>
                    <span className="text-brand-accent font-semibold text-sm">
                      {exp.company}
                    </span>
                  </div>
                  <span className="text-zinc-500 text-xs font-medium md:text-right shrink-0">
                    {exp.date}
                  </span>
                </div>

                {/* Highlights */}
                <ul className="space-y-3 text-sm text-zinc-400 mb-6 leading-relaxed">
                  {exp.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-brand-accent/70"
                    >
                      <strong className="text-zinc-200 font-medium">
                        {highlight.title}:
                      </strong>{" "}
                      {highlight.text}
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-semibold px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors duration-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

