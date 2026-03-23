import Link from "next/link";

const exploreLinks = [
  { label: "Locales", href: "/" },
  { label: "Portafolio", href: "/portfolio" },
  { label: "Prensa", href: "/" },
];

const legalLinks = [
  { label: "Términos", href: "/" },
  { label: "Privacidad", href: "/" },
];

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Brand */}
          <div>
            <p className="font-headline italic text-xl text-on-surface mb-5 uppercase tracking-widest">
              LUXOR WEDDINGS
            </p>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed mb-8 max-w-xs">
              Curando bodas inolvidables en los rincones más bellos de Paraguay.
              Cada detalle es una promesa de excelencia.
            </p>
            <div className="flex gap-5">
              <a
                href="#"
                aria-label="Instagram"
                className="text-on-surface hover:text-primary transition-colors duration-200"
              >
                <span className="material-symbols-outlined text-xl">
                  photo_camera
                </span>
              </a>
              <a
                href="#"
                aria-label="WhatsApp"
                className="text-on-surface hover:text-primary transition-colors duration-200"
              >
                <span className="material-symbols-outlined text-xl">chat</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-label text-xs uppercase tracking-[0.2em] text-on-surface mb-5">
                Explora
              </h4>
              <ul className="space-y-3">
                {exploreLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-label text-xs uppercase tracking-[0.2em] text-on-surface mb-5">
                Legal
              </h4>
              <ul className="space-y-3">
                {legalLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="bg-surface-container p-8 rounded-lg">
            <h4 className="font-headline text-lg text-on-surface mb-3">
              Newsletter
            </h4>
            <p className="font-body text-sm text-on-surface-variant mb-6 leading-relaxed">
              Suscríbete para recibir inspiración y consejos exclusivos para tu
              gran día.
            </p>
            <form className="relative">
              <label htmlFor="newsletter-email" className="sr-only">
                Correo electrónico
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="CORREO ELECTRÓNICO"
                autoComplete="email"
                className="w-full bg-transparent border-b border-outline-variant/40 py-2 pr-8 focus:border-secondary focus:outline-none transition-colors font-label text-xs tracking-widest placeholder:text-on-surface-variant/50"
              />
              <button
                type="submit"
                aria-label="Suscribirse"
                className="absolute right-0 bottom-2 text-secondary hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-sm">mail</span>
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-outline-variant/20 text-center">
          <p className="font-label text-xs tracking-widest uppercase text-on-surface-variant/60">
            © {year} Luxor Weddings Paraguay. Hecho para la Eternidad.
          </p>
        </div>
      </div>
    </footer>
  );
}
