# Plan de Migración: wenfing-sama.zip → Next.js (wedding-planner-sama)

## Resumen

Adaptar las 4 pantallas HTML estáticas del zip (`inicio`, `servicios`, `portfolio`, `contacto`) y el sistema de diseño editorial ("The Curated Heirloom") al proyecto Next.js 16 + Tailwind CSS 4 + TypeScript existente.

---

## Fuente de Verdad

| Archivo ZIP | Pantalla | Ruta Next.js propuesta |
|---|---|---|
| `inicio_luxor_weddings/code.html` | Home (hero, servicios, galería, venues, testimonios) | `app/page.tsx` |
| `servicios_luxor_weddings/code.html` | Servicios (3 tiers + adicionales + CTA) | `app/servicios/page.tsx` |
| `portfolio_luxor_weddings/code.html` | Portafolio (bento grid editorial) | `app/portfolio/page.tsx` |
| `contacto_luxor_weddings/code.html` | Contacto + Sobre Nosotras (Isabella bio + formulario) | `app/contacto/page.tsx` |
| `luz_de_azahar/DESIGN.md` | Sistema de diseño completo | Referencia para tokens y reglas |

---

## Fase 0 — Configuración Base

### 0.1 Tailwind CSS 4 — Design Tokens

Tailwind 4 usa `@theme` en CSS en lugar de `tailwind.config.js`. Migrar los tokens del zip a `app/globals.css`:

- [ ] Definir la paleta completa de colores bajo `@theme inline { ... }` (primary `#795556`, secondary `#496455`, tertiary `#775a19`, surfaces, on-colors, etc.)
- [ ] Definir las custom font families: `--font-headline: 'Noto Serif', serif` y `--font-body: 'Manrope', sans-serif`
- [ ] Definir border-radius tokens: `DEFAULT: 0.125rem`, `lg: 0.25rem`, `xl: 0.5rem`, `full: 0.75rem`
- [ ] Agregar CSS custom para Material Symbols y utilidades editoriales (`editorial-shadow`, `editorial-image-mask`, etc.)

### 0.2 Fuentes

- [ ] Configurar `Noto Serif` y `Manrope` via `next/font/google` en `app/layout.tsx`
- [ ] Configurar Material Symbols Outlined (link externo en `<head>` o alternativa con iconos SVG/Lucide)

### 0.3 Layout Root (`app/layout.tsx`)

- [ ] Actualizar metadata: título "LUXOR WEDDINGS | Bodas de Lujo en Paraguay", descripción SEO
- [ ] Aplicar clases base al `<body>`: `bg-background text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container`
- [ ] Definir `lang="es"` en el `<html>`

---

## Fase 1 — Componentes Compartidos

### 1.1 Navbar (`components/navbar.tsx`)

- [ ] Nav fija con glassmorphism: `bg-white/80 backdrop-blur-xl`
- [ ] Logo "LUXOR WEDDINGS" en `font-headline italic`
- [ ] Links de navegación: Inicio, Servicios, Portafolio, Nosotros, Contacto
- [ ] Botón CTA "Reservar Consulta" / "Agendar Consulta"
- [ ] Menú mobile (hamburger) — no existe en los HTML, hay que crearlo
- [ ] Active state: link activo con `border-b border-primary font-bold`
- [ ] Usar `next/link` con `usePathname()` para active state dinámico

### 1.2 Footer (`components/footer.tsx`)

- [ ] Unificar los footers (varían entre pantallas) en uno consistente
- [ ] 3 columnas: Brand + descripción | Links Explorar | Legal + Newsletter
- [ ] Colores según design tokens (evitar los `emerald-*` y `stone-*` hardcodeados del HTML, mapear al sistema)
- [ ] Copyright dinámico con año actual

### 1.3 Iconos

- [ ] Decidir estrategia: ¿Material Symbols via CDN link o reemplazar con SVG/Lucide icons?
- [ ] Si CDN: agregar `<link>` en layout via `metadata` o componente `<head>`
- [ ] Si SVG: crear componentes para cada icono usado (`auto_awesome`, `design_services`, `event_available`, `arrow_forward`, `star`, `chevron_left/right`, `photo_camera`, `chat`, `mail`, etc.)

---

## Fase 2 — Páginas

### 2.1 Home (`app/page.tsx`)

Secciones a implementar (en orden):

1. **Hero** — Imagen fullscreen + overlay gradient + heading editorial + 2 CTAs
2. **Servicios Preview** — Layout asimétrico 5/7 cols con sticky sidebar + 3 cards de servicio
3. **Galería Bento** — Grid `4 cols × 2 rows` (800px height) con hover zoom + overlay labels
4. **Venues (Image Vellum)** — Fullwidth image bg + glassmorphism card flotante con lista de venues
5. **Testimonios** — 2 cards con rating stars, quote, avatar + nombre + ubicación
6. **Footer**

Notas:
- Las imágenes del HTML usan URLs de `lh3.googleusercontent.com` (AIDA/Google generated). Descargar y colocar en `public/images/` o mantener URLs externas como placeholder temporal.
- Usar `next/image` con `fill` o `width/height` para todas las imágenes.

### 2.2 Servicios (`app/servicios/page.tsx`)

Secciones:

1. **Hero Header** — Centrado, label + h1 editorial + descripción
2. **Tier 1: Planificación Integral** — Grid 2 cols, imagen izq (aspect 4/5) + texto der + lista de features con iconos
3. **Tier 2: Planificación Parcial** — Fondo `surface-container-low`, layout invertido (flex-row-reverse)
4. **Tier 3: Coordinación Día B** — Grid 2 cols + 2 mini-cards con hover
5. **Servicios Adicionales** — 3 columnas centradas, solo texto
6. **CTA Banner** — Fondo `primary`, texto `on-primary`, letras decorativas L/W
7. **Footer**

### 2.3 Portfolio (`app/portfolio/page.tsx`)

Secciones:

1. **Header** — Asimétrico: título izq + descripción der alineada abajo
2. **Grid Bento** — 3 artículos:
   - Item 1 (full-width 12 cols): Imagen panorámica con overlay card glassmorphism
   - Item 2 (7 cols): Card con imagen 4/5 + texto debajo
   - Item 3 (5 cols): Imagen cuadrada + card con borde sutil
3. **CTA** — Fondo `secondary-container/30` con blobs decorativos blur
4. **Footer**

### 2.4 Contacto (`app/contacto/page.tsx`)

Secciones:

1. **Intro Editorial (Sobre Nosotras)** — Grid 5/7: retrato Isabella + card flotante asimétrica + bio texto + social links
2. **Formulario de Contacto** — Grid 2 cols: form izq (inputs bottom-border-only, labels gold) + galería imágenes der
3. **Cierre Signature** — Separador sutil + "L W" + frase + iconos
4. **Footer**

Formulario fields: nombre, nombre pareja, fecha evento (date), nro invitados (number), mensaje (textarea), botón enviar.

---

## Fase 3 — Imágenes y Assets

### 3.1 Estrategia de Imágenes

- [ ] **Opción A (Recomendada para MVP):** Mantener las URLs externas de Google como placeholders temporales
- [ ] **Opción B (Producción):** Descargar todas las imágenes a `public/images/` con nombres descriptivos:
  - `hero-garden.jpg`
  - `gallery-table.jpg`, `gallery-bouquet.jpg`, `gallery-cake.jpg`, `gallery-ceremony.jpg`
  - `venue-manor.jpg`
  - `testimonial-couple-1.jpg`, `testimonial-couple-2.jpg`
  - `services-decor.jpg`, `services-cake.jpg`, `services-jewelry.jpg`
  - `portfolio-cathedral.jpg`, `portfolio-lake.jpg`, `portfolio-modern.jpg`
  - `isabella-portrait.jpg`
  - `contact-ambience.jpg`, `contact-rings.jpg`, `contact-venue.jpg`
  - `floral-watermark.png`
- [ ] Configurar `next.config.ts` con `images.remotePatterns` para `lh3.googleusercontent.com` si se usan URLs externas
- [ ] Usar `<Image>` de Next.js con `priority` en hero images, `loading="lazy"` en el resto

### 3.2 Screenshots de Referencia

Los archivos `screen.png` de cada carpeta del zip sirven como referencia visual. Copiar a `docs/design-reference/` para consulta durante la implementación.

---

## Fase 4 — Interactividad y Polish

### 4.1 Animaciones

- [ ] Scroll reveal (Intersection Observer) para secciones — implementar como hook `useScrollReveal` o usar `motion` (framer-motion)
- [ ] Hover effects en galería (zoom `scale-105/110` con `transition-transform duration-700`)
- [ ] Hover en cards de servicio (`hover:shadow-2xl hover:border-secondary`)
- [ ] Botón active state (`active:scale-90`)

### 4.2 Responsive / Mobile

- [ ] Los HTML solo tienen desktop + algo de `md:` breakpoints
- [ ] Diseñar menú hamburger mobile para la navbar
- [ ] Revisar que el bento grid de galería colapse correctamente en mobile (1 col)
- [ ] Asegurar que los layouts asimétricos (12 cols grid) se linearicen en mobile
- [ ] Testear formulario en mobile

### 4.3 Accesibilidad

- [ ] Asegurar contraste suficiente (verificar `on-surface` vs `surface` ratios)
- [ ] `alt` descriptivos en todas las imágenes (ya están en los HTML)
- [ ] Focus states visibles en inputs y links
- [ ] Semantic HTML: `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- [ ] `aria-label` en botones de navegación del carrusel de testimonios

---

## Fase 5 — Refinamiento del Design System

### 5.1 Reglas del DESIGN.md a Respetar

- **No-Line Rule:** Prohibidos los borders de 1px para seccionar. Usar cambios de background (`surface` → `surface-container-low`)
- **Surface Nesting:** Capas como vellum: `surface-container-lowest` sobre `surface-container-low`
- **Ghost Border:** Si se necesita borde, usar `outline-variant` al **20% opacity**
- **No Pure Black:** Usar `on-surface (#1c1c18)` para todo el texto
- **No Pill Shapes:** Border radius máximo `md (0.375rem)`
- **Macro Spacing:** `7rem` (spacing 20) entre secciones principales
- **Glassmorphism:** `backdrop-blur-xl` + `bg-surface/80` para overlays

### 5.2 Inconsistencias a Corregir

Los HTMLs tienen inconsistencias entre sí que hay que unificar:
- Navbar: algunos usan `emerald-*` y `stone-*` hardcoded, otros usan los tokens del design system → **Unificar a tokens**
- Footer: cada página tiene un footer ligeramente diferente → **Crear un solo componente**
- Algunos botones usan `rounded-md`, otros `rounded-none` → **Estandarizar a `rounded-md` (0.375rem)**
- `font-serif` vs `font-headline` → **Siempre usar `font-headline`**

---

## Estructura Final de Archivos

```
app/
├── globals.css              ← Design tokens Tailwind 4
├── layout.tsx               ← Root layout (fonts, metadata, nav+footer)
├── page.tsx                 ← Home (Inicio)
├── servicios/
│   └── page.tsx             ← Servicios
├── portfolio/
│   └── page.tsx             ← Portafolio
└── contacto/
    └── page.tsx             ← Contacto + Sobre Nosotras
components/
├── navbar.tsx               ← Navegación compartida
├── footer.tsx               ← Footer compartido
├── material-icon.tsx        ← Wrapper para Material Symbols (opcional)
└── scroll-reveal.tsx        ← Componente/hook de animación scroll
public/
└── images/                  ← Imágenes descargadas del diseño
docs/
└── design-reference/        ← Screenshots PNG del zip (referencia)
```

---

## Orden de Ejecución Recomendado

| Paso | Tarea | Dependencias |
|------|-------|-------------|
| 1 | Fase 0: globals.css + layout.tsx + fonts | Ninguna |
| 2 | Fase 1.1: Navbar | Fase 0 |
| 3 | Fase 1.2: Footer | Fase 0 |
| 4 | Fase 3.1: Configurar imágenes (remote patterns o descarga) | Fase 0 |
| 5 | Fase 2.1: Home page | Fases 0-1 |
| 6 | Fase 2.2: Servicios | Fases 0-1 |
| 7 | Fase 2.3: Portfolio | Fases 0-1 |
| 8 | Fase 2.4: Contacto | Fases 0-1 |
| 9 | Fase 4: Animaciones + responsive + a11y | Fases 0-3 |
| 10 | Fase 5: Review final de consistencia con DESIGN.md | Todo |

---

## Notas Importantes

- **Next.js 16**: Leer `node_modules/next/dist/docs/` antes de escribir código — las APIs pueden diferir del training data.
- **Tailwind CSS 4**: Usa `@theme` en CSS, NO `tailwind.config.js`. La config del zip (que usa TW3 CDN) debe traducirse.
- **React 19**: Server Components por defecto. Solo marcar `"use client"` donde se necesite interactividad (navbar mobile toggle, scroll observer, form handlers).
- **Imágenes**: `next/image` requiere `width`/`height` o `fill` + container con `relative`. Configurar `remotePatterns` en `next.config.ts`.
