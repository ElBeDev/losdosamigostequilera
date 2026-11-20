# Plan del sitio — Los 2 Amigos Tequila Museum & Tasting Gallery

Modelo de referencia: https://cazcabel.com. La información del negocio está en [NEGOCIO.md](NEGOCIO.md).

## 1. Objetivo

Cazcabel vende botellas; Los 2 Amigos vende una visita. El sitio usa la misma estructura y el mismo lenguaje visual de Cazcabel, pero cada pantalla empuja hacia una sola acción: **reservar la experiencia** (Setmore) o **escribir por WhatsApp**.

Público principal: turistas de Canadá y Estados Unidos hospedados en la Riviera Nayarit. Por eso el sitio abre en inglés y tiene versión completa en español.

## 2. Qué se toma de Cazcabel

| Elemento de Cazcabel | Cómo queda aquí |
|---|---|
| Barra de navegación flotante, de cristal, con logo al centro | Igual, con el logo de Los 2 Amigos y un botón "Book now" |
| Portada a pantalla completa con titular en mayúsculas anchas | Foto del patio con papel picado y agave, titular "Got a Mexican friend?" |
| Tipografía display ancha (Rexton) + sans condensada (Univers Condensed) | Krona One + Barlow Condensed (equivalentes libres de Google Fonts) |
| Fondo crema y azul pizarra | Fondo crema y verde azulado profundo del logo |
| Tarjetas de producto en forma de arco con color plano | Arcos con los colores del papel picado y botellas ilustradas |
| Pestañas "Tequila / Liqueur" con subrayado ondulado | Pestañas "Tequila / Sabores" con subrayado de papel picado |
| Banda partida: foto + cita sobre color | Foto de la tahona + cita de la familia |
| Franja de premios | Franja de reputación: 5.0 en Google, N.º 1 en TripAdvisor, 4.ª generación, sin costo de entrada |
| Tarjetas de cocteles con receta en ventana | Paloma, Cantarito y Margarita con jarabe de agave |
| Carrusel infinito de Instagram | Carrusel infinito con fotos reales de visitantes |
| Pie de página oscuro con ilustraciones | Pie con agaves ilustrados, datos de contacto y aviso de consumo responsable |
| Verificación de edad con "Remember me" | Igual, bilingüe |
| Selector EN / ES | Igual |

## 3. Qué se mejora

1. **Papel picado como firma visual.** Tiras de papel picado dibujadas en SVG separan secciones y se mecen suavemente. Es lo primero que se ve al llegar al lugar y nadie más lo tiene.
2. **Sección "La experiencia" paso a paso**, que Cazcabel no necesita: bienvenida, recorrido, tahona y horno, degustación.
3. **Reseñas reales** de Google y TripAdvisor con su calificación.
4. **Sección de visita completa**: mapa, horario, pick-up, botones de WhatsApp, llamada y cómo llegar.
5. **Botón de WhatsApp fijo** en móvil, porque es el canal que ya usan.
6. **Rendimiento**: sitio estático, imágenes en WebP en dos tamaños, sin librerías de animación pesadas (Cazcabel carga GSAP y varios scripts de Shopify).
7. **SEO local**: datos estructurados de atracción turística, etiquetas por idioma, mapa del sitio, textos pensados para "tequila tasting near Bucerías / Nuevo Vallarta / Punta de Mita".
8. **Accesibilidad**: contraste revisado, navegación con teclado, respeto a "reducir movimiento".

## 4. Mapa del sitio

Cada página existe en inglés (`/`) y en español (`/es/`).

| Ruta | Página | Contenido |
|---|---|---|
| `/` | Inicio | Portada, introducción al tequila con arcos, banda de cita, pasos de la experiencia, reputación, cocteles, reseñas, visita, carrusel, pie |
| `/experience/` | La experiencia | Qué incluye, los cuatro momentos del recorrido, datos prácticos, preguntas frecuentes, reservar |
| `/tequilas/` | Nuestros tequilas | Blanco, Reposado, Añejo y sabores, cada uno en panel grande con pestañas |
| `/story/` | Nuestra historia | La familia, el proceso artesanal en cuatro pasos, la gente del lugar |
| `/cocktails/` | Cocteles | Recetas con el tequila de la casa |
| `/visit/` | Visítanos | Mapa, dirección, horario, pick-up, contacto, reservar |

## 5. Sistema de diseño

**Colores**

| Token | Hex | Uso |
|---|---|---|
| Agave profundo | `#0F3D47` | Fondos oscuros, titulares sobre crema |
| Agave | `#1E7C8C` | Acento principal, enlaces |
| Verde agua | `#7BBFB0` | Detalles, iconos sobre oscuro |
| Crema | `#FFF9F1` | Fondo general |
| Tinta | `#171514` | Texto, el negro del bigote |
| Rosa mexicano | `#E5197D` | Papel picado, arco |
| Naranja | `#F47C20` | Papel picado, arco |
| Amarillo | `#F6C12C` | Papel picado, botón principal |
| Verde | `#3FA863` | Papel picado, arco |
| Turquesa | `#2BB8C6` | Papel picado, arco |
| Morado | `#7A3E9D` | Papel picado |

**Tipografía**: Krona One para titulares (mayúsculas, espaciado amplio). Barlow Condensed para navegación, etiquetas y botones. Barlow Semi Condensed para párrafos.

**Movimiento**: aparición suave al hacer scroll, zoom lento en la portada, papel picado que se mece, carrusel infinito. Todo se apaga si el visitante pide menos movimiento.

## 6. Tecnología

- **Next.js 16** (App Router) con TypeScript, exportado como sitio 100% estático. Se puede subir a Vercel o a Hostinger sin servidor.
- CSS propio con variables, sin frameworks de UI.
- Textos en un diccionario por idioma (`content/en.ts`, `content/es.ts`) para que cambiar un texto no requiera tocar componentes.
- Imágenes del negocio optimizadas a WebP en `public/img`.
- Sin base de datos, sin formularios que guarden datos. Reservar abre Setmore; contactar abre WhatsApp.

## 7. Contenido que es provisional

Queda marcado en el código y se resuelve con los pendientes de NEGOCIO.md:

- Las botellas son **ilustraciones** hasta tener fotos de producto.
- Las notas de cata son descripciones generales de cada tipo de tequila, no fichas oficiales.
- Las recetas de cocteles son las clásicas, no las de la casa.
- No se publican precios, graduación ni NOM.
- La historia familiar se cuenta solo con lo que ellos ya publicaron.

## 8. Orden de trabajo

1. Crear el proyecto y preparar imágenes y logo.
2. Sistema de diseño: tokens, tipografía, papel picado, botones.
3. Componentes compartidos: verificación de edad, navegación, pie, botón de WhatsApp.
4. Página de inicio completa en ambos idiomas.
5. Páginas interiores.
6. SEO, datos estructurados, mapa del sitio.
7. Compilar, abrir en el navegador y revisar en escritorio y móvil.
