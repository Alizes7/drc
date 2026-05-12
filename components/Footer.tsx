"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import GoldenBackground from "@/components/GoldenBackground";

const links = {
  institucional: [
    { name: "Sobre Nós", href: "#sobre" },
    { name: "Equipe", href: "#equipe" },
    { name: "Diferenciais", href: "#diferenciais" },
    { name: "Depoimentos", href: "#depoimentos" },
  ],
  areas: [
    { name: "Direito Empresarial", href: "#areas" },
    { name: "Direito Tributário", href: "#areas" },
    { name: "Contencioso Cível", href: "#areas" },
    { name: "Direito Contratual", href: "#areas" },
  ],
  contato: [
    { name: "+55 11 91225-2450", href: "tel:+5511912252450" },
    { name: "contato@drcadvogados.com.br", href: "mailto:contato@drcadvogados.com.br" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <GoldenBackground variant="cool" showOrbs={false} showLines={false} />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] max-w-[800px] h-[1px] z-10" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,169,110,0.15), transparent)' }} aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-6">
              <Image src="/logo.png" alt="" width={40} height={40} className="w-10 h-10" />
              <div>
                <span className="text-lg font-semibold tracking-widest text-[#F5F5F0] font-serif">DRC ADVOGADOS</span>
                <p className="text-[10px] tracking-[0.3em] text-[#5A5A52] uppercase">Advocacia Empresarial</p>
              </div>
            </div>
            <p className="text-sm text-[#5A5A52] leading-relaxed">Excelência jurídica com foco em resultados para empresas nacionais e internacionais.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
            <h4 className="text-[#C9A96E] text-xs tracking-[0.3em] uppercase mb-6">Institucional</h4>
            <ul className="space-y-3">
              {links.institucional.map((link) => (
                <li key={link.name}><a href={link.href} className="text-sm text-[#7A7A72] hover:text-[#C9A96E] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A96E] focus-visible:outline-offset-2 rounded-sm">{link.name}</a></li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
            <h4 className="text-[#C9A96E] text-xs tracking-[0.3em] uppercase mb-6">Áreas de Atuação</h4>
            <ul className="space-y-3">
              {links.areas.map((link) => (
                <li key={link.name}><a href={link.href} className="text-sm text-[#7A7A72] hover:text-[#C9A96E] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A96E] focus-visible:outline-offset-2 rounded-sm">{link.name}</a></li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}>
            <h4 className="text-[#C9A96E] text-xs tracking-[0.3em] uppercase mb-6">Contato</h4>
            <ul className="space-y-3">
              {links.contato.map((link) => (
                <li key={link.name}><a href={link.href} className="text-sm text-[#7A7A72] hover:text-[#C9A96E] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A96E] focus-visible:outline-offset-2 rounded-sm">{link.name}</a></li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-[#5A5A52]">R. Dr. Geraldo Campos Moreira, 164, Cj 134<br />Cidade Monções, São Paulo/SP</p>
          </motion.div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#1A1A1A] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#3A3A32]">© 2025 DRC Advogados. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-[#3A3A32] hover:text-[#C9A96E] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A96E] focus-visible:outline-offset-2 rounded-sm">Política de Privacidade</a>
            <a href="#" className="text-xs text-[#3A3A32] hover:text-[#C9A96E] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A96E] focus-visible:outline-offset-2 rounded-sm">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
