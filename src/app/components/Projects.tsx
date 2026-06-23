"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

interface ProjectButton {
  label: "GitHub" | "Ver la Web" | "Ver Ejemplo";
  href: string;
}

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  buttons: ProjectButton[];
}

const PROJECTS: ProjectItem[] = [
  {
    id: "smartstock",
    title: "SmartStock",
    description: "Sistema IoT con tecnología RFID para la automatización de inventarios sin fricción. Integra analítica predictiva de demanda y reabastecimiento en tiempo real, digitalizando el control de existencias a través de portales de lectura automáticos.",
    image: "/01.png",
    tags: ["RFID", "IoT", "Data Analytics", "Next.js"],
    buttons: [
      { label: "GitHub", href: "https://github.com/HatCodeDev/smartstock" },
      { label: "Ver Ejemplo", href: "https://smartstock-zv35.onrender.com/" }
    ]
  },
  {
    id: "pagina-uvp",
    title: "Página UVP",
    description: "Mantenimiento preventivo, actualización de contenidos e implementación de nuevas secciones críticas para el portal institucional de la UVP. Optimicé el rendimiento y los tiempos de carga, garantizando alta disponibilidad.",
    image: "/02.png",
    tags: ["PHP", "JavaScript", "Web Performance", "SEO"],
    buttons: [
      { label: "Ver la Web", href: "https://www.uvp.mx/" }
    ]
  },
  {
    id: "portal-web-cju",
    title: "Portal Web CJU",
    description: "Plataforma administrativa integral construida con Laravel para el control de asistencia mediante códigos QR en la Casa del Jubilado Universitario. Automatiza la asignación de talleres, horarios y la generación de gafetes institucionales.",
    image: "/03.png",
    tags: ["Laravel", "PHP", "MySQL", "QR Codes"],
    buttons: []
  },
  {
    id: "cafeteria",
    title: "Landing para Cafetería",
    description: "Sitio promocional responsive para negocio gastronómico con panel autoadministrable (backend) para la gestión dinámica de menús, horarios de atención y actualización de banners publicitarios de temporada.",
    image: "/04.png",
    tags: ["Laravel", "Blade", "MySQL", "Tailwind CSS"],
    buttons: [
      { label: "GitHub", href: "https://github.com/HatCodeDev/MeowCafe" }
    ]
  },
  {
    id: "metropoli-uvp",
    title: "Página Web Metrópoli",
    description: "Portal de registro y captación de prospectos para el evento vocacional de la UVP. Diseñado con flujos optimizados de conversión para guiar a estudiantes de bachillerato a experimentar la vida universitaria.",
    image: "/05.png",
    tags: ["HTML", "CSS", "JavaScript", "Lead Capture"],
    buttons: [
      { label: "Ver la Web", href: "https://metropoli.uvp.mx/" }
    ]
  },
  {
    id: "mitokali",
    title: "Mitokali",
    description: "Migración tecnológica y refactorización completa del sitio web institucional hacia el stack corporativo basado en Laravel. Mejoré la mantenibilidad del código y la velocidad de respuesta del servidor.",
    image: "/06.png",
    tags: ["Laravel", "PHP", "Refactoring", "Database Migration"],
    buttons: [
      { label: "Ver la Web", href: "https://mitokali.com/" }
    ]
  },
  {
    id: "grupo-illel",
    title: "Grupo Illel",
    description: "Sistema modular interno (ERP) para la gestión y control de personal de una filial corporativa. Programé componentes de UI reutilizables y modulares con React y TypeScript, integrando flujos con APIs REST internas.",
    image: "/07.png",
    tags: ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
    buttons: []
  },
  {
    id: "foro-investigacion-uvp",
    title: "Foro de Investigación UVP",
    description: "Mantenimiento continuo y optimización del portal oficial para el Foro de Investigación Científica de la UVP. Implementé mejoras de rendimiento y accesibilidad para el catálogo de ponencias y memorias.",
    image: "/08.png",
    tags: ["PHP", "CSS", "Web Accessibility", "Optimization"],
    buttons: [
      { label: "Ver la Web", href: "https://www.uvp.mx/foro-investigacion/" }
    ]
  }
];

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 70, damping: 14 }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 60,
      damping: 14,
      delay: (i % 3) * 0.1,
    }
  })
};

export default function Projects() {
  return (
    <section id="proyectos" className="w-full max-w-6xl mx-auto px-6 py-20 scroll-mt-12">
      <motion.div
        variants={headerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
          Proyectos
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, index) => (
          <motion.article
            key={project.id}
            custom={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="flex flex-col h-full bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-2xl hover:border-zinc-700 hover:shadow-[0_0_25px_rgba(251,69,102,0.15)] hover:scale-[1.02] focus-within:scale-[1.02] focus-within:border-zinc-700 focus-within:shadow-[0_0_25px_rgba(251,69,102,0.15)] transition-all duration-300 group"
          >
            {/* Image Wrapper */}
            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-t-2xl bg-zinc-950">
              <Image
                src={project.image}
                alt={`Captura de pantalla del proyecto ${project.title}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Content Container */}
            <div className="flex flex-col flex-grow p-6">
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-accent transition-colors duration-200">
                {project.title}
              </h3>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Description (pushes buttons to bottom) */}
              <p className="text-zinc-400 text-sm flex-grow mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Action Buttons Wrapper */}
              {project.buttons.length > 0 && (
                <div className="flex gap-3 mt-auto pt-4 border-t border-zinc-800/40 w-full">
                  {project.buttons.map((btn) => {
                    const isGitHub = btn.label === "GitHub";
                    return (
                      <Link
                        key={btn.label}
                        href={btn.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 inline-flex justify-center items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent ${isGitHub
                          ? "bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:text-white"
                          : "bg-brand-accent text-white hover:bg-brand-accent/90"
                          }`}
                        aria-label={`${btn.label} del proyecto ${project.title}`}
                      >
                        {isGitHub ? (
                          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                          </svg>
                        ) : (
                          <svg className="w-3.5 h-3.5 stroke-current" fill="none" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        )}
                        <span>{btn.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
