# CLAUDE.md — Repo de código del sitio web Suggestion (suggestion.pe)

> Actualizado el 28-dic-2026. Los documentos de `docs-fuente/` son el punto de partida de 2026 y en varios datos ya quedaron atrás (teléfono, botones, número de páginas). **Cuando un documento y el código digan cosas distintas, manda el código**: los datos de contacto en `src/lib/site.ts`, los botones en `src/lib/cta.ts`, los precios en `src/content/precios.ts`.

## Qué estamos construyendo
Sitio de Suggestion: agencia de marketing del Perú que mide hasta la venta. Hoy tiene 24 servicios, 7 rubros, 9 páginas de ciudad, casos, portafolio y un blog; el número exacto sale de los archivos de `src/content/` (no lo escribas a mano en un texto: cuéntalo con `.length`). Intención mixta, informativa y de compra: el contenido se mantiene y a quien ya está interesado se le lleva a **escribir por WhatsApp**, que es la conversión que se mide (evento `contact`).

## Stack (decidido)
- **Next.js (App Router) + TypeScript** — SSG/SSR para SEO.
- **Tailwind CSS** — con los tokens de `docs-fuente/17_Sistema_de_Diseno.md`.
- Blog en datos: `src/content/blog.ts` y `src/content/blog-crm.ts` (no hay MDX).
- **Deploy: Vercel.**
- Sin librerías de UI pesadas; componentes propios y accesibles.

## Documentos fuente (NO inventar contenido) — todos en `docs-fuente/`
| Necesitas… | Archivo |
|---|---|
| Arquitectura/silos | `docs-fuente/01_Arquitectura_Silo_Suggestion.md` |
| Mapa de rutas y jerarquía | `docs-fuente/02_Mapa_del_Sitio_Completo.md` |
| Meta títulos + estructura H1-H6 (6 páginas top) | `docs-fuente/04_OnPage_SEO_Estructura.md` |
| Meta + estructura (35 páginas restantes) | `docs-fuente/05_OnPage_SEO_Resto_Paginas.md` |
| Copy Home + 5 servicios top | `docs-fuente/06_Copy_Home_y_Top6.md` |
| Copy 11 servicios | `docs-fuente/07_Copy_Resto_Servicios.md` |
| Copy 5 sectores + hub | `docs-fuente/08_Copy_Sectores.md` |
| Copy categorías, blog, raíz | `docs-fuente/09_Copy_Categorias_Blog_Raiz.md` |
| Análisis competidores y canibalización | `docs-fuente/10_Analisis_Competidores_y_Canibalizacion.md` |
| Plan de blog (24) | `docs-fuente/11_Plan_24_Entradas_Blog.md` |
| Schema JSON-LD + SEO técnico | `docs-fuente/12_Datos_Estructurados_y_SEO_Tecnico.md` |
| Entradas de blog redactadas | `docs-fuente/13`, `14`, `15_Blog_Entradas_*.md` |
| **Brief técnico de build** | `docs-fuente/16_Brief_Tecnico_Build.md` |
| **Sistema de diseño** | `docs-fuente/17_Sistema_de_Diseno.md` |
| **Índice ruta → contenido** | `docs-fuente/18_Indice_Contenido_y_Rutas.md` |
| Keywords (matriz por página) | `docs-fuente/03_Keywords_Master_Suggestion.xlsx` |
| **Técnica de copy (dolor, consecuencia, solución)** | `docs-fuente/24_Tecnica_de_Copy_Paulo_Restrepo.md` |

## Reglas de oro
1. **Una keyword principal por página**; respeta la asignación de `docs-fuente/10_…md` (Home = "agencia de marketing digital"; Marketing Digital = head del servicio; Publicidad Digital = "google ads/pauta").
2. **Un solo H1 por página.** Jerarquía H2-H6 exactamente como en docs 04/05, sin saltar niveles.
3. **Categorías de servicio = páginas hub.** Si una solo duplica el head de un hijo, márcala `noindex` (ver doc 10).
4. **Cada página lleva su Schema JSON-LD** (doc 12) vía un componente `<JsonLd>`.
5. **Botón principal:** abre WhatsApp con el tema de la página ya escrito (`CTA_WHATSAPP`, `CTA_HABLAR` y `mensajePrecio()` en `src/lib/cta.ts`). Las páginas de producto a cotizar usan «Cotiza». **Ningún botón se llama «Agenda una llamada» ni «Enviar por WhatsApp»**: Meta tenía reglas sobre esos textos que contaban ventas y contactos falsos. El número sale siempre de `site.whatsappNumber`, nunca escrito a mano. Como el sitio añade una línea de referencia al final del mensaje, cada mensaje de WhatsApp debe ser una frase completa.
5b. **Solo dos ofertas gratis, con estos nombres:** «consultoría cero» (30 minutos) y «auditoría gratis en 48 horas» (3 mejoras, 48 horas hábiles). «Diagnóstico» es un plan de pago: no se usa como nombre de algo gratis.
5c. **Precios y nombres de plan:** solo los de `src/content/precios.ts`, todos «más IGV». Ninguna cifra de resultados que no esté en `src/content/casos.ts`; para el caso inmobiliario rige `docs-fuente/21_Guardarrailes_Caso_Ceinys.md`.
5d. **«En Ica»:** solo para lo que depende del lugar (imprenta, letreros, gigantografías, producción, BTL) y en las páginas que ya posicionan con esa palabra. Lo digital es para todo el Perú; el equipo trabaja desde Ica y eso se dice como dato, no como límite.
6. **Mobile-first, Core Web Vitals primero.** `next/image` (AVIF/WebP), fuentes optimizadas, lazy loading.
7. **Voz de marca:** directa, anti-vanidad, transparente. "Convertimos atención en ventas. No es lo que ves." No agregar relleno ni cambiar el copy aprobado.
8. **Idioma:** español Perú (celular, video). `lang="es-PE"`, `hreflang="es-PE"` (salen de `site.lang`).

## Datos de contacto / marca
- Marca: **Suggestion** · Dominio: **suggestion.pe** · Alcance: **todo el Perú**, con equipo en Ica.
- WhatsApp y teléfono: **+51 920 010 308** (el 937 770 159 de los documentos antiguos ya no se usa) · Email: **hola@suggestion.pe**
- Atención de personas: lunes a sábado, de 8:30 a 18:30 (`site.horario`; es la única promesa de respuesta de la web).
- Instagram: `suggestion.mkt` · Facebook: `Suggestion.mk`
- Colores: naranja `#ff8c00` y cian `#00bfff` (variables `--orange` y `--cyan` en `src/app/globals.css`; el `#F26A21` del doc 17 quedó atrás).

## Orden de trabajo
Sigue el roadmap de `docs-fuente/16_Brief_Tecnico_Build.md` (setup → layout/componentes → Home → servicios → sectores → blog → SEO técnico → QA → deploy). Build guiado por datos (`content/servicios.ts`, `content/sectores.ts`) en vez de páginas hardcodeadas.

## Definición de "terminado" por página
Meta title/description correctos · H1 único + jerarquía exacta · copy del doc correspondiente · Schema válido (Rich Results Test) · CTA funcionando · responsive · Lighthouse ≥ 90 en SEO y Performance.

## Flujo de git
`main` es lo que está publicado en suggestion.pe. Los cambios se preparan en una rama aparte, se revisan en su enlace de prueba de Vercel y pasan a `main` solo con el visto bueno del dueño. Commits descriptivos.

## Scripts
- `scripts/portafolio-imagenes.mjs` reescribe las fotos del portafolio desde una carpeta que solo existe en la computadora del dueño. Si no encuentra fotos de origen, no borra nada.
- `scripts/generate-assets.mjs` y `scripts/apply-seo.mjs` son de la primera versión del sitio: revisar antes de correrlos, pueden pisar trabajo posterior.
