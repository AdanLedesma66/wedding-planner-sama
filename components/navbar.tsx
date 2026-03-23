"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Portafolio", href: "/portfolio" },
  { label: "Nosotros", href: "/contacto#nosotros" },
  { label: "Contacto", href: "/contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => {
    const base = href.split("#")[0];
    if (base === "/") return pathname === "/";
    return pathname.startsWith(base);
  };

  return (
    <nav
      className="fixed top-0 w-full z-50 bg-surface-container-lowest/80 backdrop-blur-xl border-b border-outline-variant/20"
      aria-label="Navegación principal"
    >
      <div className="flex justify-between items-center px-6 md:px-12 py-5 max-w-full">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-headline italic text-on-surface tracking-tight"
        >
          LUXOR WEDDINGS
        </Link>

        {/* Desktop Links */}
        <div
          className="hidden md:flex items-center gap-10 font-label text-xs uppercase tracking-[0.2em]"
          role="list"
        >
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              role="listitem"
              className={
                isActive(href)
                  ? "text-primary font-bold border-b border-primary pb-0.5"
                  : "text-on-surface-variant hover:text-primary transition-colors duration-200"
              }
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href="/contacto"
          className="hidden md:inline-flex items-center bg-secondary text-on-secondary px-8 py-3 rounded-md font-label text-[10px] uppercase tracking-[0.3em] hover:bg-primary transition-colors duration-300"
        >
          Agendar Consulta
        </Link>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 text-on-surface"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="material-symbols-outlined text-2xl">
            {menuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-surface-container-lowest border-t border-outline-variant/20 px-6 pb-6">
          <nav className="flex flex-col gap-5 pt-6" aria-label="Menú móvil">
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={
                  isActive(href)
                    ? "font-label text-sm uppercase tracking-widest text-primary font-bold"
                    : "font-label text-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"
                }
              >
                {label}
              </Link>
            ))}
            <Link
              href="/contacto"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center bg-secondary text-on-secondary px-6 py-3 rounded-md font-label text-[10px] uppercase tracking-[0.3em] hover:bg-primary transition-colors"
            >
              Agendar Consulta
            </Link>
          </nav>
        </div>
      )}
    </nav>
  );
}
