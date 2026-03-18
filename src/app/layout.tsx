import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brenda Martins Advocacia | Assessoria Juridica Estrategica",
  description: "Escritorio de advocacia especializado em defesa criminal com atuacao em diversas areas do Direito. Natal-RN.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className="antialiased bg-dark-950 text-dark-100">
        {children}
      </body>
    </html>
  );
}
