import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Contacto & Sobre Nosotras",
  description:
    "Cuéntanos sobre tu boda soñada. Contáctate con Isabella y el equipo Luxor Weddings para comenzar a crear tu historia.",
};

const IMAGES = {
  isabella:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDa3paEC2_03vnbKpNQkmhmT-_fknvGMBVZScUOuwwtNnXWRaTorEfoTeYOTnmn4vorcMsmGA-n3E8ZHJkel4EQ0rUSecxbvN0tDdm250AAuj_9rHIxt_2OhRsyQ9sJXidb9d6_MckpWUxTNs_FPi83m_RQdxx_UtIFTDoznYWkZ-T3OTONr7l4oTaUpVbdDy8nRIUxzyZx-5cVJka84GNUbrmhi2xHadPyMCjP2l-lMIj3x3-o4mENqYoEuRF2K6rUKP8Zh7PBOw",
  ambience:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCXoEJDmvJOua2E6-63T5n5H_0Rjc9YVeLsXANcXeLcoQL9fHdYPlIK9241C0gn_ffwzTAeXGuKj-skHxCaFvWuQJMEmmN9LDSv4hsjnvVb48lR72jMcVux9pCADNl0nSVLamAROFnMVco0GbKOA1lMbcysRFnm_x57LRajEteEXOcjTtpbjq9F123uObY1VqJ2EKtyKh7f0aujZZOOhE34kb3SzOCcpmHqRSDxU8zi7t949X1MG4CUp6yBY9UC0yVw7kTYEmWHWA",
  rings:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBq8J-X3c_wTIIdKppDXbInIlvzGf5ZFv7P45bIzV9Wmrsu4G4_ML3_vIPmhTkzWfhKodym16-G-wePP9L43bg8VfcSboVjfbcpfMhnKRbGHwbaMfT2T3H1qNipR5aJbdRFB9h8HiQdVjDQiB31ZDZQZdv57V-BcvWQdV_1NZ3AyToGUu1zF-YxLnvYuf2CoTtDNpIyo7AxSQYkcmvxXuNo4TGNBZCCDHSJB40FWgtETzWgoF4hVG_83eksN_1jHqeMmL_NoIItJA",
  venue:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA5FnNSdtMG-J41ivrB9JEv9x4EE6Xt9P7cJAsKpPs4hhfcYZ3U5l07K-KYzkqdjnhrghxcGTOjbtVx3u4r6_YIVhresZvD3CAwAeYIb-lKBrR65H513bLMcg_Fourfjk-FWc9D4N-m0dQc4oXi-lIn5zed9JdTKtRIlYxRlavspydoOMDHMXZcFKR61z5s9Xo7Yhp9g42yHeJZ0eNkQlc0l1WfMtYGW3-oDnbhFmvu9buljpXjg7Y0xO8kul-jrl8_d76jvapRTA",
};

export default function ContactoPage() {
  return (
    <div className="pt-48 pb-24 overflow-x-hidden">

      {/* ── Sección: Sobre Isabella ───────────────────── */}
      <section
        id="nosotros"
        className="max-w-7xl mx-auto px-6 md:px-12 mb-40 reveal-on-scroll"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          {/* Portrait */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] overflow-hidden editorial-shadow">
              <Image
                src={IMAGES.isabella}
                alt="Isabella, Directora Creativa de Luxor Weddings"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-1000"
              />
            </div>
            {/* Asymmetric label */}
            <div className="absolute -bottom-10 -left-6 md:-left-12 bg-white/60 backdrop-blur-sm p-8 max-w-xs hidden md:block">
              <span className="font-label text-primary text-[10px] uppercase tracking-[0.4em] mb-2 block">
                Directora Creativa
              </span>
              <p className="font-headline italic text-primary text-xl">
                Curando la esencia del romance paraguayo.
              </p>
            </div>
          </div>

          {/* Bio */}
          <div className="lg:col-span-7 space-y-10">
            <header>
              <span className="font-label text-primary uppercase tracking-[0.4em] text-[10px] mb-4 block">
                Narrativa Personal
              </span>
              <h1 className="font-headline text-5xl md:text-7xl text-on-surface leading-tight font-light">
                Hola, soy <br />
                <i className="text-primary font-light">Isabella</i>
              </h1>
            </header>
            <div className="space-y-6 max-w-xl">
              <p className="text-lg leading-relaxed text-on-surface-variant font-light">
                En el corazón de Paraguay, donde las tradiciones vibrantes se
                encuentran con la elegancia atemporal, encuentro mi propósito.
                Durante más de una década, mi pasión ha sido transformar los
                susurros de un &ldquo;sí, acepto&rdquo; en celebraciones
                orquestales de amor.
              </p>
              <p className="text-lg leading-relaxed text-on-surface-variant font-light">
                Creo que una boda no es solo un evento; es una reliquia curada.
                Cada detalle, desde el aroma de los azahares hasta el ritmo de
                la música, debe contar la historia única de dos almas que se
                vuelven una.
              </p>
            </div>
            <div className="flex items-center gap-12 pt-4">
              <a
                href="#"
                className="flex items-center gap-3 text-on-surface-variant hover:text-primary transition-colors"
                aria-label="Instagram de Luxor Weddings"
              >
                <span className="material-symbols-outlined text-xl">
                  photo_camera
                </span>
                <span className="font-label text-[10px] uppercase tracking-[0.3em]">
                  Instagram
                </span>
              </a>
              <a
                href="#"
                className="flex items-center gap-3 text-on-surface-variant hover:text-primary transition-colors"
                aria-label="WhatsApp de Luxor Weddings"
              >
                <span className="material-symbols-outlined text-xl">chat</span>
                <span className="font-label text-[10px] uppercase tracking-[0.3em]">
                  WhatsApp
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Formulario de Contacto ────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-32 reveal-on-scroll">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">

          {/* Form */}
          <div className="order-2 lg:order-1">
            <div className="mb-16">
              <h2 className="font-headline text-4xl md:text-5xl mb-4 font-light">
                Comencemos su Historia
              </h2>
              <p className="font-body text-on-surface-variant italic font-light text-lg">
                Compartan su visión y permítannos crear algo eterno.
              </p>
            </div>

            <form action="#" className="space-y-12">
              {/* Names */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <label
                    htmlFor="nombre"
                    className="font-label text-[10px] uppercase tracking-[0.3em] text-primary mb-2 block"
                  >
                    Su Nombre
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    autoComplete="given-name"
                    placeholder="Nombre completo"
                    className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:border-primary focus:outline-none px-0 py-3 transition-colors font-body text-lg placeholder:text-outline/30"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pareja"
                    className="font-label text-[10px] uppercase tracking-[0.3em] text-primary mb-2 block"
                  >
                    Nombre de su Pareja
                  </label>
                  <input
                    id="pareja"
                    name="pareja"
                    type="text"
                    autoComplete="off"
                    placeholder="Nombre completo"
                    className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:border-primary focus:outline-none px-0 py-3 transition-colors font-body text-lg placeholder:text-outline/30"
                  />
                </div>
              </div>

              {/* Date & Guests */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <label
                    htmlFor="fecha"
                    className="font-label text-[10px] uppercase tracking-[0.3em] text-primary mb-2 block"
                  >
                    Fecha del Evento
                  </label>
                  <input
                    id="fecha"
                    name="fecha"
                    type="date"
                    className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:border-primary focus:outline-none px-0 py-3 transition-colors font-body text-lg text-on-surface-variant"
                  />
                </div>
                <div>
                  <label
                    htmlFor="invitados"
                    className="font-label text-[10px] uppercase tracking-[0.3em] text-primary mb-2 block"
                  >
                    Número de Invitados
                  </label>
                  <input
                    id="invitados"
                    name="invitados"
                    type="number"
                    min="1"
                    placeholder="Cantidad aproximada"
                    className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:border-primary focus:outline-none px-0 py-3 transition-colors font-body text-lg placeholder:text-outline/30"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="mensaje"
                  className="font-label text-[10px] uppercase tracking-[0.3em] text-primary mb-2 block"
                >
                  Su Mensaje
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={4}
                  placeholder="Cuénteme sobre la boda de sus sueños..."
                  className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:border-primary focus:outline-none px-0 py-3 transition-colors font-body text-lg placeholder:text-outline/30 resize-none"
                />
              </div>

              <div className="pt-8">
                <button
                  type="submit"
                  className="bg-primary text-on-primary px-16 py-6 rounded-md font-label text-[10px] uppercase tracking-[0.4em] hover:bg-secondary transition-all duration-500 shadow-xl shadow-primary/10"
                >
                  Enviar Consulta
                </button>
              </div>
            </form>
          </div>

          {/* Images */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="relative aspect-video overflow-hidden editorial-shadow rounded-lg">
              <Image
                src={IMAGES.ambience}
                alt="Ambiente de lujo en venue de boda"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="relative aspect-square overflow-hidden editorial-shadow rounded-lg">
                <Image
                  src={IMAGES.rings}
                  alt="Anillos de boda sobre tela de seda"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-1000 hover:scale-110"
                />
              </div>
              <div className="relative aspect-square overflow-hidden editorial-shadow rounded-lg">
                <Image
                  src={IMAGES.venue}
                  alt="Vista exterior del venue"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-1000 hover:scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Cierre Signature ─────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="border-t border-outline-variant/20 pt-16 flex flex-col md:flex-row justify-between items-center gap-8 opacity-60">
          <span className="font-headline italic text-primary text-2xl">
            L W
          </span>
          <p className="font-label text-[10px] uppercase tracking-[0.5em] text-center">
            La elegancia es la única belleza que nunca se desvanece.
          </p>
          <div className="flex gap-4" aria-hidden="true">
            <span className="material-symbols-outlined text-primary">
              auto_awesome
            </span>
            <span className="material-symbols-outlined text-primary">
              favorite
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
