"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import GoldenBackground from "@/components/GoldenBackground";

const depoimentos = [
  { texto: "A DRC Advogados se tornou um parceiro estratégico fundamental para nossa empresa. A qualidade técnica e o comprometimento com resultados superaram todas as expectativas.", autor: "Marcelo Andrade", cargo: "CEO, Grupo Andrade" },
  { texto: "Excelência jurídica combinada com atendimento personalizado. A equipe entende perfeitamente as necessidades do negócio e entrega soluções práticas e eficientes.", autor: "Patrícia Lima", cargo: "Diretora Jurídica, TechCorp Brasil" },
  { texto: "Profissionalismo impecável e resultados consistentes. Recomendo a DRC para qualquer empresa que busque excelência em assessoria jurídica empresarial.", autor: "Roberto Santos", cargo: "Presidente, Santos Holding" },
];

export default function DepoimentosSection() {
  const [current, setCurrent] = useState(0);

  // useCallback para evitar recriações
  const next = useCallback(() => setCurrent((prev) => (prev + 1) % depoimentos.length), []);
  const prevFn = useCallback(() => setCurrent((prev) => (prev - 1 + depoimentos.length) % depoimentos.length), []);

  useEffect(() => { 
    const timer = setInterval(next, 6000); 
    return () => clearInterval(timer); 
  }, [next]);

  return (
    <section id="depoimentos" className="relative py-24 md:py-32 overflow-hidden">
      <GoldenBackground variant="cool" showOrbs={true} showLines={true} />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] max-w-[600px] h-[1px] z-10" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,169,110,0.25), transparent)' }} aria-hidden="true" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] max-w-[600px] h-[1px] z-10" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,169,110,0.25), transparent)' }} aria-hidden="true" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, margin: "-100px" }} 
          transition={{ duration: 0.6 }} 
          className="text-center mb-16"
        >
          <span className="text-[#C9A96E] text-xs tracking-[0.3em] uppercase mb-4 block">Depoimentos</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#F5F5F0] mb-6 font-['Cormorant_Garamond']">O Que Dizem <span className="text-gold-gradient font-medium">Nossos Clientes</span></h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div 
              key={current} 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -20 }} 
              transition={{ duration: 0.4 }} 
              className="text-center"
            >
              {/* MAIS VISÍVEL: opacidade do quote aumentada */}
              <Quote className="w-10 h-10 text-[#C9A96E]/50 mx-auto mb-8" aria-hidden="true" />
              <p className="text-xl md:text-2xl text-[#E8E8E0] leading-relaxed mb-8 font-light italic">"{depoimentos[current].texto}"</p>
              <div>
                <p className="text-[#C9A96E] font-medium text-lg">{depoimentos[current].autor}</p>
                <p className="text-[#7A7A72] text-sm">{depoimentos[current].cargo}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-12">
            <button 
              onClick={prevFn} 
              className="p-2 border border-[#222222] text-[#7A7A72] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A96E] focus-visible:outline-offset-2 rounded-sm" 
              aria-label="Depoimento anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {depoimentos.map((_, index) => (
                <button 
                  key={index} 
                  onClick={() => setCurrent(index)} 
                  className={`h-2 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A96E] focus-visible:outline-offset-2 ${index === current ? "bg-[#C9A96E] w-6" : "bg-[#333333] w-2"}`} 
                  aria-label={`Ir para depoimento ${index + 1}`} 
                  aria-current={index === current ? "true" : undefined} 
                />
              ))}
            </div>
            <button 
              onClick={next} 
              className="p-2 border border-[#222222] text-[#7A7A72] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A96E] focus-visible:outline-offset-2 rounded-sm" 
              aria-label="Próximo depoimento"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
