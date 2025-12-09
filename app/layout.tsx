import Header from "@/components/Header/Header";
import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "FIPE API V2",
  description: "Consulta FIPE utilizando Next.js App Router",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-900 text-white min-h-screen">
        <Header />
        {children}
      </body>
    </html>
  );
}
