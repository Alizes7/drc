"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import GoldenParticles from "./GoldenParticles";

export default function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Seção principal do site"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
        role="img"
        aria-label="Fachada de prédios corporativos em São Paulo"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/70 to-[#0A0A0A]/95" />
      </div>

      <GoldenParticles />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* NOME DA EMPRESA - MAIS DESTACADO E PROPORCIONAL */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <div className="inline-flex flex-col items-center">
            <span className="text-[#C9A96E] text-[10px] sm:text-xs tracking-[0.4em] uppercase mb-3">
              Escritório de Advocacia
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-[#F5F5F0] font-serif tracking-[0.15em]">
              DRC <span className="text-gold-gradient font-medium">ADVOGADOS</span>
            </h2>
            <div className="mt-3 w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-[#F5F5F0] leading-[1.1] mb-8 font-serif"
        >
          Especializados em{" "}
          <span className="text-gold-gradient font-medium">Direito Empresarial</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-base sm:text-lg md:text-xl text-[#9A9A92] max-w-3xl mx-auto mb-12 leading-relaxed px-4"
        >
          Parceria estratégica com excelência jurídica e resultados assertivos. Soluções
          preventivas, consultivas e contenciosas de alto padrão para empresas nacionais e
          internacionais.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://wa.me/5511912252450"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-[#C9A96E] text-[#0A0A0A] font-medium tracking-wider text-sm hover:bg-[#D4B896] transition-all duration-300 w-full sm:w-auto justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A96E] focus-visible:outline-offset-2 rounded-sm relative overflow-hidden"
            aria-label="Agende sua consulta pelo WhatsApp"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            <span className="relative z-10">AGENDE SUA CONSULTA</span>
            <ArrowRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
          <a
            href="#areas"
            className="inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 border border-[#F5F5F0]/20 text-[#F5F5F0] tracking-wider text-sm hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all duration-300 w-full sm:w-auto justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A96E] focus-visible:outline-offset-2 rounded-sm"
            aria-label="Conheça nossas áreas de atuação"
          >
            CONHEÇA NOSSAS ÁREAS
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-16 sm:mt-20 grid grid-cols-3 gap-6 sm:gap-8 max-w-2xl mx-auto"
        >
          {[
            { number: "20+", label: "Anos de Experiência" },
            { number: "11", label: "Áreas Especializadas" },
            { number: "Brasil", label: "Atendimento Nacional" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-light text-[#C9A96E] font-serif mb-1">
                {stat.number}
              </div>
              <div className="text-[10px] sm:text-xs text-[#7A7A72] tracking-wider uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
