import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "LUXOR WEDDINGS | Bodas de Lujo en Paraguay",
  description:
    "Planificación, diseño y coordinación experta de bodas de lujo en Paraguay. Hacemos realidad tu boda ideal.",
};

const IMAGES = {
  hero: "https://lh3.googleusercontent.com/aida-public/AB6AXuDP8uCff-238eTaxd5QrqsQAB7Na35spV_y9RUnV9JULlpRSutr553w1ya9uXlyImjha7FgRyJTqHh4l9qfbVi_NLsHoyRkwMTk0p7QLpJj4_NtjdCtmzlhk_abaHG6Qx7ls3Wfu3W9e8rR--VSpzh45biEavx_zJM2beAvM26sQwX3IDJcnyO8fEvwcBF06rqqCvG0vrvGXmO2Q21xxR-MohGopWRjYwIHmCHta2rUme2NN_AtnaWsQvjLOFpsAGNmDeP7Wi-3Ew",
  galleryTable:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAu-OdMNTXVloHhIUrSgjzESOVWg2iWyEKA6wF1XpeXZE0ePsgWkW-NY0wmlau00LsU7WUQdFbt2cCwEd5VY4TwsG9LWUxa0WB69pCx7giRnZMdZJpHea1NC6mfWOaV70bocdl3iUd__ROOqwG3zHw-Cg2pI23YKhR6Tlu2a8ov2C3AQsPBqY1RSuHb0SKL5YVi_jKAKk1XpkvgdYL1N9icrMWmHpC2QYfe0MmPDh4LwyK2n4Qyjc7oHnnNR37yQIXfcgnBZRY7XA",
  galleryBouquet:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCg1NfbmNUDNJVGSQx8iMAuuwa790thpRH_hRv0HHuwWd1UBoXsnXBGfbZFWw9oAyy2gGIgyEhYintJLzFZ1XKHqy_eHRZmvQ2tdp8dLYqbrIov1p22ZJ6cQfhBRC4hSFSX88rziTUqGznlU6-3XxGoEMmS-36QeojlUf8FsIG00hUa6yVyDQSVPlTQWwaaraD9fwnTI1uEcSsy9ekUaXiBXjNwjaUjGaGrT6zY94KnJh7mwdtvC8qXmoyCw51t9jG3Mn2rpTDShA",
  galleryCake:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBJMsalKgmh6_tn-dtysty9NsVCkcnxFfi4EPBcV5f-RDdiiWelJor6DaaOE1IELUVQq-OHE8JsY3WhJEnLq3Yn1yBlQCY-NORfomCf5FWo7Neio2mhhoX8IiMtFUeUM-lsIAjabzroIEfRg1GOplvfApZp7MMUFGp9fanbTUnBMwRsLr4LBH4GHYzhn_XBIQ6RmQm-dC3HIKy2M7uu74d69siMBbr9bcOVuDCpN2n6dpEiO72ilegHX6MVu7UCLIBwJREC9S0sdA",
  galleryCeremony:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDwWegLa-MaXk7sKwX9sBxGpGqEG3T4ox3KmhqK1Bsnz9P1qSRofVofbWtCBu0sBJ14JxRdq3SjjdNpD_35Xjp6P6ESmUVLmF-C_Awpdl0Gs0KaRD4ppz8g2L_BWdPtA7rJPBvQ-7ldiy1AHecTWz62JLKWuvBIeoWV8BuSEZiJ_4VseYOQytKoawAPDT8EA5kOWTT5TAOX2U3Y03EHiRhqfRyXZw0JIMABpX9fwmopkReomLe6i3Rsn_Pw",
  venues:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAaxMPT1OdNRnZO7e-6i1a4pHjCS-Kmz4bfE1u9qeE1VI9TW32TD-yGgj1GgeMOLei0zetKNC6SaoV8i9Z6KdfRAdk_gKJAR1cDu8XH-fMTKrogAM7IsXI36aRI8VyFX2Hx1cdJ64ygBVZvKfloBQHCWD3WPWpgKgJzDCtD5MkiXX8NjwytkCKQuq5_qLLz3Lf1pCyaMTTQ6wcf8x3-bEMQ7gPJuKq79v4f2rYc23a2_9LIIR0NzkVxmbP9Hew_4tvRsEp_4_YCWw",
  couple1:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuADSNZenje72F6RdnG0TYdzfhNc4IDJxQ6PLSQvmEgeK-B8i2UwykQTOsqF_14I8wU5Em2aicFtdJ3WZB5UzkXQGNjKsNkaVaa96FHlQFm77RubXhn-1ILphBfOfm9AERvd0y4OEdVJ-jrREi6lKIKQaSP2GaJSqOu2LdDjbWQax-1OwWzvDYqMmiumWprx1h4n45m5DGMl0Yv4Wo5Btsly_stYLfB3WARKCFH8f7XzvubTaODVt-yOsoFn8dBN2-FTOnCZ7cgBlw",
  couple2:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCgNBGQxpiG_9E9THt12xgrejNz73JXWeW_k8pX1qTmPjf-2K3m7MqBvs5nqayTTEjImFXEw-4-JNsrsy079N2t9g_pr1R9zkCPT0wYBNy38pfDg2_icRVVkJYwXoTMwK7i6suGVttuEaklG57ecmWHeFS7Z2mfiRy-MVgcocQvRVOKNJC-2eHwsBWDbFU8sxb4j-AdY3O42ZraLy2QuYaYs66ztvd3SORgzBk-glMqc6E68KCXirm9pPg72yuGbwxjzKEi1quyDQ",
};

const services = [
  {
    icon: "auto_awesome",
    title: "Planificación Integral",
    description:
      "Diseñado para parejas que desean una experiencia sin estrés. Gestionamos cada proveedor, contrato y detalle creativo desde el primer día.",
    bg: "bg-surface-container-lowest",
  },
  {
    icon: "design_services",
    title: "Diseño & Estilismo",
    description:
      "Creamos una identidad visual única para su boda, integrando la paleta de colores, floristería y mobiliario en una composición artística.",
    bg: "bg-surface-container-low",
  },
  {
    icon: "event_available",
    title: "Coordinación del Día",
    description:
      "Para quienes ya tienen todo listo pero necesitan que la ejecución sea perfecta. Tomamos el mando 4 semanas antes del evento.",
    bg: "bg-surface-container-lowest",
  },
];

const venues = [
  { num: "01.", name: "La Quinta de los Arroyos", sub: "Naturaleza Viva" },
  { num: "02.", name: "Club Centenario", sub: "Elegancia Tradicional" },
  { num: "03.", name: "Hotel Bourbon", sub: "Lujo Contemporáneo" },
];

const testimonials = [
  {
    quote:
      "Superaron cada expectativa. No solo planificaron una boda, crearon una atmósfera mágica que nuestros invitados aún comentan meses después.",
    name: "María & Alejandro",
    event: "Boda en Altos, 2024",
    image: IMAGES.couple1,
  },
  {
    quote:
      "La coordinación del día fue impecable. Pudimos relajarnos y vivir cada segundo sabiendo que Luxor tenía el control total de los tiempos.",
    name: "Sofía & Juan Pablo",
    event: "Hotel Bourbon, 2023",
    image: IMAGES.couple2,
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.hero}
            alt="Boda de Lujo en Paraguay"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl px-6 text-center pt-24">
          <span className="inline-block font-label text-tertiary uppercase tracking-[0.3em] mb-6 text-sm">
            Estableciendo el Estándar en Paraguay
          </span>
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl text-on-surface leading-tight mb-8">
            Hacemos realidad tu{" "}
            <span className="italic font-light">boda ideal</span> en el corazón
            de Paraguay
          </h1>
          <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-12 leading-relaxed">
            Planificación, diseño y coordinación experta para que solo disfrutes
            de tu gran día.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/contacto"
              className="bg-secondary text-on-secondary px-10 py-5 rounded-md font-label text-sm uppercase tracking-widest hover:opacity-90 transition-all shadow-xl shadow-secondary/10"
            >
              Reservar Consulta
            </Link>
            <Link
              href="/portfolio"
              className="group flex items-center justify-center gap-3 px-10 py-5 font-label text-sm uppercase tracking-widest text-primary border border-outline-variant/20 rounded-md hover:bg-surface-container-low transition-all"
            >
              Ver Portafolio
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Services Preview ─────────────────────────── */}
      <section className="py-32 px-6 md:px-12 bg-surface reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Sticky sidebar */}
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-8">
                Excelencia en cada{" "}
                <span className="italic text-primary">detalle</span>
              </h2>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-12">
                Desde la concepción hasta el último brindis, Luxor Weddings
                eleva cada momento con una curaduría impecable y una gestión
                logística sin fisuras.
              </p>
              <div className="space-y-4">
                <div className="w-24 h-px bg-tertiary" />
                <span className="block font-label text-tertiary uppercase tracking-widest text-xs">
                  Servicios Exclusivos
                </span>
              </div>
            </div>

            {/* Cards */}
            <div className="lg:col-span-7 space-y-12">
              {services.map(({ icon, title, description, bg }) => (
                <div
                  key={title}
                  className={`group ${bg} p-10 rounded-lg hover:shadow-2xl hover:shadow-secondary/5 transition-all duration-500 border-l-4 border-transparent hover:border-secondary`}
                >
                  <span className="material-symbols-outlined text-4xl text-primary mb-6 block">
                    {icon}
                  </span>
                  <h3 className="font-headline text-2xl mb-4 text-on-surface">
                    {title}
                  </h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Gallery Bento ────────────────────────────── */}
      <section className="py-32 bg-surface-container-low overflow-hidden reveal-on-scroll">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-headline text-4xl md:text-6xl mb-6 italic">
              Galería de Ensueño
            </h2>
            <div className="w-16 h-1 bg-tertiary mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 md:h-[800px]">
            {/* Large: table décor */}
            <div className="h-72 md:h-auto md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-lg">
              <Image
                src={IMAGES.galleryTable}
                alt="Decoración de Mesa de Boda"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <p className="text-white font-label tracking-widest text-sm uppercase">
                  La Quinta de los Arroyos, 2023
                </p>
              </div>
            </div>

            {/* Top-right: bouquet */}
            <div className="h-48 md:h-auto md:col-span-2 relative group overflow-hidden rounded-lg">
              <Image
                src={IMAGES.galleryBouquet}
                alt="Ramo de Novia"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            {/* Bottom-right left: cake */}
            <div className="h-48 md:h-auto relative group overflow-hidden rounded-lg">
              <Image
                src={IMAGES.galleryCake}
                alt="Pastel de Boda"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            {/* Bottom-right right: ceremony */}
            <div className="h-48 md:h-auto relative group overflow-hidden rounded-lg">
              <Image
                src={IMAGES.galleryCeremony}
                alt="Ceremonia al Aire Libre"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Venues: Image Vellum ──────────────────────── */}
      <section className="relative py-40 reveal-on-scroll">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.venues}
            alt="Lugar de Lujo en Paraguay"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-on-surface/40" />
        </div>

        {/* Glassmorphism card */}
        <div className="relative z-10 max-w-4xl ml-auto mr-6 md:mr-12 lg:mr-32 px-6 md:px-0">
          <div className="bg-surface/90 backdrop-blur-xl p-12 md:p-20 shadow-2xl border border-white/20 rounded-lg">
            <span className="font-label text-tertiary uppercase tracking-widest text-sm mb-6 block">
              Destinos Exclusivos
            </span>
            <h2 className="font-headline text-4xl md:text-5xl mb-8 leading-tight">
              Escenarios Icónicos en Paraguay
            </h2>
            <div className="space-y-8 mb-12">
              {venues.map(({ num, name, sub }) => (
                <div key={num} className="flex items-center gap-6">
                  <span className="text-2xl font-headline italic text-primary flex-shrink-0">
                    {num}
                  </span>
                  <p className="text-xl font-body">
                    {name} —{" "}
                    <span className="text-on-surface-variant">{sub}</span>
                  </p>
                </div>
              ))}
            </div>
            <p className="text-on-surface-variant italic mb-10 leading-relaxed">
              &ldquo;Contamos con alianzas preferenciales con los venues más
              prestigiosos del país, garantizando disponibilidad y beneficios
              exclusivos para nuestras parejas.&rdquo;
            </p>
            <Link
              href="/portfolio"
              className="inline-block text-secondary font-label uppercase tracking-widest text-xs border-b border-secondary/30 pb-2 hover:border-secondary transition-colors"
            >
              Ver todos los locales
            </Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────── */}
      <section className="py-32 px-6 bg-surface reveal-on-scroll">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-xl">
              <h2 className="font-headline text-4xl md:text-6xl mb-6">
                Nuestras Parejas
              </h2>
              <p className="text-on-surface-variant text-lg">
                Testimonios de historias que se convirtieron en eternidad.
              </p>
            </div>
            <div className="hidden md:flex gap-4">
              <button
                aria-label="Anterior testimonio"
                className="w-14 h-14 rounded-full border border-outline-variant flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-all"
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button
                aria-label="Siguiente testimonio"
                className="w-14 h-14 rounded-full border border-outline-variant flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-all"
              >
                <span className="material-symbols-outlined">
                  chevron_right
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {testimonials.map(({ quote, name, event, image }) => (
              <div
                key={name}
                className="bg-surface-container-low p-12 rounded-lg flex flex-col justify-between"
              >
                <div>
                  <div
                    className="flex gap-1 text-tertiary mb-8"
                    aria-label="5 estrellas"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="font-headline text-2xl italic leading-relaxed mb-10">
                    &ldquo;{quote}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden bg-surface-dim flex-shrink-0">
                    <Image
                      src={image}
                      alt={`Perfil de ${name}`}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-on-surface">{name}</p>
                    <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant">
                      {event}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
