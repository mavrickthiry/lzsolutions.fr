import type { Metadata } from "next";
import { Josefin_Sans, Montserrat } from "next/font/google";
import "./globals.css";

const josefinSans = Josefin_Sans({
  variable: "--font-josefin",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "LzSolution - Services Premium de Plomberie",
  description: "Entreprise de plomberie haut de gamme. Services d'urgence, installations modernes et maintenance pour résidences et entreprises.",
  keywords: ["plomberie", "chauffage", "urgence", "services premium", "réparations"],
  openGraph: {
    title: "LzSolution - Services Premium de Plomberie",
    description: "Entreprise de plomberie haut de gamme. Services d'urgence, installations modernes et maintenance.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${josefinSans.variable} ${montserrat.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
