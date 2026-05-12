"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { name: "Início", href: "#inicio" },
  { name: "Sobre Nós", href: "#sobre" },
  { name: "Áreas de Atuação", href: "#areas" },
  { name: "Diferenciais", href: "#diferenciais" },
  { name: "Equipe", href: "#equipe" },
  { name: "Depoimentos", href: "#depoimentos" },
  { name: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.2, rootMargin: "-80px 0px -50% 0px" }
    );

    navLinks.forEach((link) => {
      const section = document.querySelector(link.href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#C9A96E] focus:text-[#0A0A0A] focus:font-medium"
      >
        Pular para o conteúdo principal
      </a>

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-[#C9A96E]/10 shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
            : "bg-transparent"
        }`}
        role="navigation"
        aria-label="Navegação principal"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo + Nome da empresa */}
            <a 
              href="#inicio" 
              className="flex items-center gap-3 group"
              aria-label="DRC Advogados - Voltar ao início"
            >
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
                <Image
                  src="/logo.png"
                  alt=""
                  fill
                  className="object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(201,169,110,0.4)]"
                  priority
                  sizes="48px"
                />
              </div>
              {/* NOME DA EMPRESA AO LADO DA LOGO */}
              <div className="hidden sm:flex flex-col">
                <span className="text-sm sm:text-base font-semibold tracking-[0.2em] text-[#F5F5F0] font-serif leading-tight">
                  DRC ADVOGADOS
                </span>
                <span className="text-[9px] tracking-[0.25em] text-[#C9A96E] uppercase">
                  Advocacia Empresarial
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`relative px-4 py-2 text-xs tracking-[0.15em] uppercase transition-colors duration-300 ${
                      isActive 
                        ? "text-[#C9A96E]" 
                        : "text-[#9A9A92] hover:text-[#F5F5F0]"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span>{link.name}</span>
                    {/* Traço dourado abaixo do ativo */}
                    <span 
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-gradient-to-r from-[#C9A96E] to-[#D4B896] transition-all duration-300 ${
                        isActive ? "w-4/5 opacity-100" : "w-0 opacity-0"
                      }`} 
                    />
                  </a>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <a
                href="https://wa.me/5511912252450"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-2 px-6 py-2.5 overflow-hidden rounded-sm bg-gradient-to-r from-[#C9A96E] to-[#B89A60] hover:from-[#D4B896] hover:to-[#C9A96E] transition-all duration-300"
                aria-label="Fale conosco pelo WhatsApp"
              >
                <span className="relative z-10 text-[#0A0A0A] text-xs tracking-[0.15em] uppercase font-medium">
                  Fale Conosco
                </span>
                <svg className="relative z-10 w-4 h-4 text-[#0A0A0A] transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center text-[#C9A96E]"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 bg-[#0A0A0A]/98 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label="Menu mobile"
        >
          <div className="absolute top-20 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A96E]/30 to-transparent" />

          <div className="flex flex-col items-center justify-center h-full gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`relative px-8 py-3 text-lg tracking-wider transition-all duration-300 ${
                    isActive 
                      ? "text-[#C9A96E]" 
                      : "text-[#F5F5F0] hover:text-[#C9A96E]"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-gradient-to-r from-[#C9A96E] to-[#D4B896]" />
                  )}
                </a>
              );
            })}

            <a
              href="https://wa.me/5511912252450"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 px-8 py-3 bg-[#C9A96E] text-[#0A0A0A] font-medium tracking-wider text-sm rounded-sm"
            >
              FALE CONOSCO
            </a>
          </div>
        </div>
      )}
    </>
  );
}
