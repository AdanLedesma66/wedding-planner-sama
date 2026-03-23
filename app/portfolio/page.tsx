import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portafolio",
  description:
    "Galería de bodas icónicas en Paraguay. Historias reales y memorias eternas creadas por Luxor Weddings.",
};

const IMAGES = {
  cathedral:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCBaNvR9jrrUFVWILr87ngdT5hSWsf4nO7aCPi0DZu-MScVY-SevgbRmk--XLahd8kGaPqRVePbkp2_uRGN4T03s8BJWFZy4JmURS8cIAoIRALpg4vlxMWw3IioZdeU4Hifer27y0OA6ZQMccu5RT2q3lXrSNPL6lHqqaP9MXczXA2x_OPwIGCtu22rijC6pC1cEvBSgk6jUz4mYJJpEmCrpok_zOn10LykScQlKchnKAwe3jyAiqo0zIEdUicp9dDP9a5M33O_8A",
  lake: "https://lh3.googleusercontent.com/aida-public/AB6AXuA81atOLkMoGcHLHt_B_017c6Oj4sZUA_P796UT0yn2FAUZaXzT7BDTFWt0q9XPNT_jNmB3wT6SxVlXjOlPQj5Sz2daV0vV5FRGYEkP1ELelAXGibuSZCP4uTTI8yf3XovhRL1UAys5F4V8y2kyO7gwR6WuY8DDU5Xj_q1VgoREsooWFe6ummalUJ4pgxiRIAV_u3V8OtFiCwKHR6Wllh_XMbgHpTooL1MgjjyeUub05Rq0xQFnknkhKngeDPf5LKVopkyRgSoyCQ",
  modern:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAsgYhUBlqPJlyceUbDbKa-2HAPzZa-VJ0Ke6lNF0lagKWLDoFwNXgWhCyj9AM_gkqVKQfXZAPpEE2H02KujUf32qqoMfwtpz57hK996OEYfzoX3u-e0DRSBmGUQ2UKcXUybZXnC3fHpUehhTlGvLkPR6wqIHV2dbqK9Jp9yiSpxPf2j0PFL7ffbWhdvA6Z5S2gw-8peS2ZC0cCymnvPNJ-Xp-dfYqxiHdW3ZBWsv4ZCDYyEO6TlF-siEGJrnilGGdG-mh9zgIhQQ",
};

export default function PortfolioPage() {
  return (
    <div className="pt-40 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* ── Header ───────────────────────────────────── */}
      <header className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <span className="font-label text-tertiary uppercase tracking-[0.2em] text-xs mb-4 block">
            Galería de Momentos
          </span>
          <h1 className="font-headline text-5xl md:text-7xl text-on-surface leading-tight">
            Historias Reales &amp; <br />
            <span className="italic font-light">Memorias Eternas</span>
          </h1>
        </div>
        <div className="md:text-right">
          <p className="font-body text-on-surface-variant max-w-xs leading-relaxed text-sm">
            Descubra la elegancia atemporal y la sofisticación de nuestras
            bodas más icónicas en los escenarios más exclusivos de Paraguay.
          </p>
        </div>
      </header>

      {/* ── Portfolio Grid ────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-12 reveal-on-scroll">

        {/* Item 1: Clásica — full width panoramic */}
        <article className="col-span-1 md:col-span-12 group relative overflow-hidden bg-surface-container-lowest rounded-lg editorial-shadow">
          <div className="relative aspect-[21/9] w-full overflow-hidden">
            <Image
              src={IMAGES.cathedral}
              alt="Boda clásica en la Catedral de Asunción"
              fill
              priority
              sizes="100vw"
              className="object-cover grayscale-[30%] group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
          {/* Info card */}
          <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full md:w-1/2">
            <div className="backdrop-blur-xl bg-surface/80 p-8 md:p-10 border-l-4 border-secondary">
              <span className="font-label text-tertiary text-[10px] tracking-[0.3em] uppercase mb-2 block">
                Tradición &amp; Grandeza
              </span>
              <h2 className="font-headline text-2xl md:text-3xl text-on-surface mb-6">
                Clásica en la Catedral de Asunción
              </h2>
              <button className="font-label text-primary text-xs uppercase tracking-widest flex items-center gap-3 group/btn hover:gap-5 transition-all">
                Ver galería
                <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-2 transition-transform">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </article>

        {/* Item 2: Romántica — 7 cols */}
        <article className="col-span-1 md:col-span-7 bg-surface-container-low p-8 md:p-12 flex flex-col group rounded-lg">
          <div className="relative aspect-[4/5] overflow-hidden rounded-md mb-8">
            <Image
              src={IMAGES.lake}
              alt="Boda romántica en el Lago Ypacaraí, San Bernardino"
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="pr-0 md:pr-12">
            <span className="font-label text-tertiary text-[10px] tracking-[0.3em] uppercase mb-2 block">
              Atardeceres Eternos
            </span>
            <h2 className="font-headline text-2xl text-on-surface mb-4">
              Romántica en San Bernardino
            </h2>
            <p className="font-body text-on-surface-variant text-sm mb-6 leading-relaxed">
              Una celebración íntima bajo la luz dorada del lago Ypacaraí,
              donde la naturaleza fue la principal invitada.
            </p>
            <button className="font-label text-primary text-xs uppercase tracking-widest flex items-center gap-3 group/btn hover:gap-5 transition-all">
              Ver galería
              <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-2 transition-transform">
                arrow_forward
              </span>
            </button>
          </div>
        </article>

        {/* Item 3: Moderna — 5 cols */}
        <article className="col-span-1 md:col-span-5 flex flex-col justify-center group">
          <div className="relative aspect-square w-full overflow-hidden rounded-md mb-8">
            <Image
              src={IMAGES.modern}
              alt="Boda moderna en salón de lujo en Asunción"
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="bg-surface-container-lowest p-8 border border-outline-variant/20 rounded-lg">
            <span className="font-label text-tertiary text-[10px] tracking-[0.3em] uppercase mb-2 block">
              Vanguardia &amp; Sofisticación
            </span>
            <h2 className="font-headline text-2xl text-on-surface mb-4">
              Moderna en Salón de Lujo
            </h2>
            <p className="font-body text-on-surface-variant text-sm mb-6 leading-relaxed">
              Líneas limpias, iluminación arquitectónica y un ambiente
              cosmopolita en el corazón corporativo de Asunción.
            </p>
            <button className="font-label text-primary text-xs uppercase tracking-widest flex items-center gap-3 group/btn hover:gap-5 transition-all">
              Ver galería
              <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-2 transition-transform">
                arrow_forward
              </span>
            </button>
          </div>
        </article>
      </section>

      {/* ── CTA ──────────────────────────────────────── */}
      <section className="mt-40 bg-secondary-container/30 p-12 md:p-24 text-center rounded-xl relative overflow-hidden reveal-on-scroll">
        <div className="relative z-10">
          <h3 className="font-headline text-4xl text-on-secondary-container mb-6">
            ¿Comenzamos a planear su historia?
          </h3>
          <p className="font-body text-on-secondary-container/80 max-w-xl mx-auto mb-10 text-lg">
            Cada detalle es una nota en la sinfonía de su gran día. Permítanos
            orquestar una experiencia que supere sus sueños más audaces.
          </p>
          <Link
            href="/contacto"
            className="inline-flex bg-secondary text-on-secondary px-12 py-4 font-label text-sm uppercase tracking-widest rounded-md hover:opacity-90 transition-opacity"
          >
            Agendar Entrevista Privada
          </Link>
        </div>
        {/* Decorative blobs */}
        <div
          className="absolute -bottom-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -top-20 -left-20 w-64 h-64 bg-tertiary/5 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
      </section>
    </div>
  );
}
