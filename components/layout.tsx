import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DRC Advogados | Advocacia Empresarial em São Paulo",
  description: "Escritório especializado em Direito Empresarial. Soluções preventivas, consultivas e contenciosas de alto padrão para empresas nacionais e internacionais. 20+ anos de experiência.",
  keywords: "advocacia empresarial, direito empresarial, advogados são paulo, consultoria jurídica, direito tributário, compliance",
  authors: [{ name: "DRC Advogados" }],
  creator: "DRC Advogados",
  publisher: "DRC Advogados",
  robots: "index, follow",
  openGraph: {
    title: "DRC Advogados | Advocacia Empresarial",
    description: "Parceria estratégica com excelência jurídica e resultados assertivos.",
    type: "website",
    locale: "pt_BR",
    siteName: "DRC Advogados",
    url: "https://sitedrc55.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "DRC Advogados | Advocacia Empresarial",
    description: "Parceria estratégica com excelência jurídica e resultados assertivos.",
  },
  alternates: {
    canonical: "https://sitedrc55.vercel.app",
  },
  verification: {
    google: "seu-codigo-aqui",
  },
  other: {
    "format-detection": "telephone=no",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          rel="preload" 
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap" 
          as="style"
        />
        <link 
          rel="stylesheet" 
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
        />
      </head>
      <body className="antialiased bg-[#0A0A0A] text-[#F5F5F0]">
        {children}
      </body>
    </html>
  );
}
