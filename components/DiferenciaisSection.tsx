"use client";

import { motion } from "framer-motion";
import { Clock, Target, MessageCircle, Award } from "lucide-react";
import GoldenBackground from "@/components/GoldenBackground";

const diferenciais = [
  { icon: Clock, number: "01", title: "Agilidade", description: "Respostas rápidas e decisões assertivas para acompanhar a velocidade dos negócios." },
  { icon: Target, number: "02", title: "Foco em Resultados", description: "Estratégias jurídicas alinhadas aos objetivos de negócio de cada cliente." },
  { icon: MessageCircle, number: "03", title: "Comunicação Clara", description: "Relatórios e pareceres em linguagem acessível, sem perder a rigorosidade técnica." },
  { icon: Award, number: "04", title: "Excelência Técnica", description: "Equipe altamente qualificada com formação contínua e acompanhamento do cenário jurídico." },
];

export default function DiferenciaisSection() {
  return (
    <section id="diferenciais" className="relative py-24 md:py-32 overflow-hidden">
      <GoldenBackground variant="intense" showOrbs={true} showLines={true} />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] max-w-[600px] h-[1px] z-10" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,169,110,0.25), transparent)' }} aria-hidden="true" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] max-w-[600px] h-[1px] z-10" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,169,110,0.25), transparent)' }} aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, margin: "-100px" }} 
          transition={{ duration: 0.6 }} 
          className="text-center mb-16"
        >
          <span className="text-[#C9A96E] text-xs tracking-[0.3em] uppercase mb-4 block">Por Que Nos Escolher</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#F5F5F0] mb-6 font-['Cormorant_Garamond']">Nossos <span className="text-gold-gradient font-medium">Diferenciais</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {diferenciais.map((item, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true, margin: "-50px" }} 
              transition={{ duration: 0.5, delay: index * 0.1 }} 
              className="group relative"
            >
              <div className="relative h-full p-8 bg-[#111111]/80 backdrop-blur-sm border border-[#222222] overflow-hidden transition-all duration-500 hover:border-[#C9A96E]/40 hover:shadow-[0_8px_40px_-12px_rgba(201,169,110,0.15)] hover:-translate-y-1">
                {/* MAIS VISÍVEL: gradiente hover aumentado */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#C9A96E]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#C9A96E] to-[#D4B896] group-hover:w-full transition-all duration-500" />
                <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-r-[40px] border-t-transparent border-r-[#C9A96E]/0 group-hover:border-r-[#C9A96E]/20 transition-all duration-500" />
                <div className="relative z-10">
                  <div className="relative mb-6 mx-auto w-16 h-16 flex items-center justify-center">
                    {/* Removido motion.div com whileHover - usa CSS puro */}
                    <div className="absolute inset-0 border border-[#222222] group-hover:border-[#C9A96E]/50 transition-colors duration-500 rotate-45 group-hover:rotate-[225deg]" />
                    <item.icon className="w-6 h-6 text-[#7A7A72] group-hover:text-[#C9A96E] transition-colors duration-500 relative z-10" />
                  </div>
                  <span className="text-[#C9A96E]/40 text-sm font-medium mb-3 block tracking-wider">{item.number}</span>
                  <h3 className="text-xl font-medium text-[#F5F5F0] mb-3 font-['Cormorant_Garamond'] group-hover:text-[#C9A96E] transition-colors duration-500">{item.title}</h3>
                  <div className="w-8 h-[1px] bg-[#333333] group-hover:w-16 group-hover:bg-[#C9A96E] transition-all duration-500 mb-4" />
                  <p className="text-sm text-[#7A7A72] group-hover:text-[#9A9A92] transition-colors duration-500 leading-relaxed">{item.description}</p>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A96E]/0 to-transparent group-hover:via-[#C9A96E]/40 transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
