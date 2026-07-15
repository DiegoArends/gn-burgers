import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GN Burgers — Gaston Networks",
  description: "Smash burgers artesanales con la identidad de Gaston Networks. Sabor épico, calidad sin concesiones.",
  keywords: ["GN Burgers", "Gaston Networks", "hamburguesas", "smash burger", "Masters League"],
  openGraph: {
    title: "GN Burgers — Gaston Networks",
    description: "Smash burgers artesanales. Sabor épico, calidad sin concesiones.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
