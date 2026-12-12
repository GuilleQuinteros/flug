import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FLUG — Ideas que toman forma",
  description:
    "Rodrigo · Diseñador gráfico y digital. Identidad visual, diseño gráfico y comunicación digital.",
  metadataBase: new URL("https://flug.studio"),
  openGraph: {
    title: "FLUG — Ideas que toman forma",
    description: "Diseño gráfico, identidad visual y comunicación digital.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
