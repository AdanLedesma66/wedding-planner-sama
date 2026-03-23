import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Servicios de Planificación",
  description:
    "Servicios exclusivos de planificación de bodas en Paraguay: Planificación Integral, Parcial y Coordinación del Día.",
};

const IMAGES = {
  tier1:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBLiV1B_n1B7MdODSGtpHJKhp9--_SA1RHT7ZFB6BPFimP2TGuhNWlYvqKp09q_i_3m6xW_TLjckIVzlzRr1AbiL3bSc1fmDZJvXYl1gaRhTcrAPYNMqQop5TWettkPv2js3-zTnEPjILGshVjHGztOUXd-jFxbUmGmNdPNE70xJtrC4arXE6gQMTGXQ9uWyHtiF6mIaXNBG3tSuPiodX3bj_NCrJXnB6G9TmG8zHJqFeCfwbG-6eejeeIy_YGPl8uR3tH3UgnaBQ",
  tier2:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBL0O79DsYKg3ucyRPoUFfda5Wtm7gSie31_IoeKBNsy1j-S_4MR6Z9Z2zWzuM8wsLRg9t4kwNuIkMDf3p2IMar84k0c0wmtUr5Cgi1D0jqFR-wn46SjCJ0kNJx5pq0s-Gv3ZWb3YAtt0bZevP27GGx7eRJ-icjLd5kp7VNCgT8qLPNRlMAGIrfd5dM2QV45iqBiYKx0MguM1-C-TXWmQ2W3wRwE-kS-EuW7c4UKUb0kcEELLHLDML-K6wrgsI-GMUL-TvU9gZl1w",
  tier3:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBq8J-X3c_wTIIdKppDXbInIlvzGf5ZFv7P45bIzV9Wmrsu4G4_ML3_vIPmhTkzWfhKodym16-G-wePP9L43bg8VfcSboVjfbcpfMhnKRbGHwbaMfT2T3H1qNipR5aJbdRFB9h8HiQdVjDQiB31ZDZQZdv57V-BcvWQdV_1NZ3AyToGUu1zF-YxLnvYuf2CoTtDNpIyo7AxSQYkcmvxXuNo4TGNBZCCDHSJB40FWgtETzWgoF4hVG_83eksN_1jHqeMmL_NoIItJA",
};

const tier1Features = [
  { icon: "auto_awesome", text: "Conceptualización estética y Moodboard personalizado." },
  { icon: "castle", text: "Búsqueda de locaciones exclusivas en Paraguay y alrededores." },
  { icon: "payments", text: "Gestión integral de presupuesto y contratación de proveedores." },
];

const tier3Cards = [
  {
    title: "Control Logístico",
    desc: 'Confirmación final con todos los proveedores y creación del "Minuto a Minuto".',
  },
  {
    title: "Kit Luxor",
    desc: "Presencia continua el día del evento con nuestro kit de emergencia exclusivo.",
  },
];

const additionalServices = [
  {
    title: "Bodas de Destino",
    desc: "Para quienes sueñan con casarse en las joyas ocultas de la región.",
  },
  {
    title: "Pedidas de Mano",
    desc: "Diseño de momentos íntimos y sorpresas que marcan el inicio del viaje.",
  },
  {
    title: "Eventos Pre-Boda",
    desc: "Cenas de ensayo y fiestas de compromiso con el sello Luxor.",
  },
];

export default function ServiciosPage() {
  return (
    <div className="pt-48 pb-24">
      {/* ── Hero Header ──────────────────────────────── */}
      <header className="max-w-7xl mx-auto px-6 md:px-12 mb-32 text-center">
        <span className="font-label text-primary uppercase tracking-[0.4em] text-[10px] mb-6 block">
          El Arte de la Celebración
        </span>
        <h1 className="font-headline text-5xl md:text-8xl text-on-surface leading-[1.1] mb-10 font-light">
          Servicios de <br />
          <i className="font-light">Planificación</i>
        </h1>
        <p className="font-body text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed font-light">
          En Luxor Weddings, transformamos visiones en realidades
          cinematográficas. Cada boda en Paraguay es un lienzo en blanco
          esperando ser pintado con sofisticación y alma.
        </p>
      </header>

      {/* ── Tier 1: Planificación Integral ───────────── */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-40 reveal-on-scroll">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={IMAGES.tier1}
                alt="Decoración de boda de lujo"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
              />
            </div>
            {/* Floating quote */}
            <div className="absolute -bottom-10 -right-10 hidden xl:block w-64 h-80 bg-surface-container p-8 editorial-shadow">
              <p className="font-headline italic text-primary text-xl leading-relaxed">
                &ldquo;Desde el primer café hasta el último baile del
                amanecer.&rdquo;
              </p>
            </div>
          </div>

          {/* Text */}
          <div className="lg:pl-10">
            <span className="font-label text-tertiary text-[10px] uppercase tracking-[0.3em] mb-4 block">
              01 / Categoría Signature
            </span>
            <h2 className="font-headline text-4xl md:text-5xl mb-8 font-light">
              Planificación Integral
            </h2>
            <p className="font-body text-on-surface-variant mb-10 leading-relaxed text-lg">
              Nuestra propuesta más completa. Diseñada para parejas que desean
              delegar cada aspecto logístico y creativo en manos expertas,
              asegurando un proceso libre de estrés y un resultado excepcional.
            </p>
            <ul className="space-y-6 mb-12">
              {tier1Features.map(({ icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-4 border-b border-outline-variant/30 pb-4"
                >
                  <span className="material-symbols-outlined text-primary flex-shrink-0">
                    {icon}
                  </span>
                  <span className="text-sm font-body tracking-wide">{text}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contacto"
              className="inline-flex items-center group/btn font-label text-[11px] uppercase tracking-[0.3em] text-primary border-b border-primary/20 pb-2 hover:border-primary transition-all"
            >
              Agendar consulta inicial
              <span className="material-symbols-outlined ml-3 text-sm group-hover/btn:translate-x-2 transition-transform">
                north_east
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Tier 2: Planificación Parcial ────────────── */}
      <section className="bg-surface-container-low py-40 mb-40 reveal-on-scroll">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row-reverse gap-20 items-center">
            {/* Image */}
            <div className="w-full lg:w-1/2">
              <div className="relative aspect-[16/10] overflow-hidden editorial-shadow">
                <Image
                  src={IMAGES.tier2}
                  alt="Pastel de boda artesanal"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 hover:scale-105"
                />
              </div>
            </div>

            {/* Text */}
            <div className="w-full lg:w-1/2">
              <span className="font-label text-tertiary text-[10px] uppercase tracking-[0.3em] mb-4 block">
                02 / Categoría Collaboration
              </span>
              <h2 className="font-headline text-4xl md:text-5xl mb-8 font-light">
                Planificación Parcial
              </h2>
              <p className="font-body text-on-surface-variant mb-6 leading-relaxed text-lg italic">
                &ldquo;Nos sumamos a mitad de camino para perfeccionar su
                visión.&rdquo;
              </p>
              <p className="font-body text-on-surface-variant mb-10 leading-relaxed">
                Ideal para parejas que ya han iniciado el proceso y tienen
                contratados sus proveedores principales, pero necesitan nuestra
                experiencia para unir las piezas y garantizar que el tramo
                final sea impecable.
              </p>
              <Link
                href="/contacto"
                className="inline-flex bg-primary text-on-primary px-10 py-5 rounded-md font-label text-[10px] uppercase tracking-[0.3em] hover:bg-secondary transition-all"
              >
                Descubrir proceso
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Tier 3: Coordinación del Día B ───────────── */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-40 reveal-on-scroll">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Text */}
          <div>
            <span className="font-label text-tertiary text-[10px] uppercase tracking-[0.3em] mb-4 block">
              03 / Categoría Execution
            </span>
            <h2 className="font-headline text-4xl md:text-5xl mb-8 font-light">
              Coordinación del Día B
            </h2>
            <p className="font-body text-on-surface-variant mb-12 leading-relaxed text-lg">
              A partir de las 4 semanas previas, tomamos las riendas de la
              logística. Nuestro objetivo es que ustedes se conviertan en
              invitados de honor en su propia boda.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {tier3Cards.map(({ title, desc }) => (
                <div
                  key={title}
                  className="p-8 border border-outline-variant/20 hover:bg-surface-container-high transition-colors"
                >
                  <h4 className="font-label text-xs uppercase tracking-widest mb-4">
                    {title}
                  </h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
            <Link
              href="/contacto"
              className="inline-flex items-center group font-label text-[11px] uppercase tracking-[0.3em] text-primary border-b border-primary/20 pb-2 hover:border-primary transition-all"
            >
              Consultar disponibilidad
              <span className="material-symbols-outlined ml-3 text-sm group-hover:translate-x-2 transition-transform">
                arrow_forward
              </span>
            </Link>
          </div>

          {/* Image */}
          <div className="relative aspect-square overflow-hidden editorial-shadow">
            <Image
              src={IMAGES.tier3}
              alt="Detalle de joyería nupcial"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── A la Carte ───────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-6 text-center mb-40 reveal-on-scroll">
        <h3 className="font-headline text-3xl mb-12 font-light italic">
          Servicios Adicionales
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {additionalServices.map(({ title, desc }) => (
            <div key={title} className="space-y-4">
              <h5 className="font-label text-xs uppercase tracking-[0.2em] text-primary">
                {title}
              </h5>
              <p className="text-sm text-on-surface-variant font-light">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 reveal-on-scroll">
        <div className="bg-primary py-24 px-12 text-center text-on-primary relative overflow-hidden rounded-lg">
          <div className="relative z-10">
            <h2 className="font-headline text-4xl md:text-6xl mb-8 font-light">
              ¿Empezamos a crear <br />
              su historia?
            </h2>
            <Link
              href="/contacto"
              className="inline-flex bg-on-primary text-primary px-12 py-6 rounded-md font-label text-[10px] uppercase tracking-[0.4em] hover:bg-surface-container transition-colors"
            >
              Iniciar consulta
            </Link>
          </div>
          {/* Decorative letters */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none select-none"
            aria-hidden="true"
          >
            <span className="absolute top-8 left-10 text-[120px] font-headline italic leading-none">
              L
            </span>
            <span className="absolute bottom-8 right-10 text-[120px] font-headline italic leading-none">
              W
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
