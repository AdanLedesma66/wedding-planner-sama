import type { Metadata } from "next";
import { Noto_Serif, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ScrollObserver from "@/components/scroll-observer";

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  variable: "--font-noto-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LUXOR WEDDINGS | Bodas de Lujo en Paraguay",
    template: "%s | LUXOR WEDDINGS",
  },
  description:
    "Planificación, diseño y coordinación experta de bodas de lujo en Paraguay. Hacemos realidad tu boda ideal en el corazón de Paraguay.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${notoSerif.variable} ${manrope.variable} scroll-smooth`}
    >
      {/* Material Symbols Outlined — React 19 hoists this to <head> */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
      />
      <body className="bg-background text-on-surface font-body antialiased selection:bg-primary-container selection:text-on-primary-container">
        {/* Skip to main content — keyboard navigation a11y */}
        <a href="#main-content" className="skip-link">
          Saltar al contenido principal
        </a>

        <Navbar />

        <main id="main-content">{children}</main>

        <Footer />

        {/* Global scroll-reveal observer (progressive enhancement) */}
        <ScrollObserver />
      </body>
    </html>
  );
}
