# Suárez Jiménez — Sitio web

Sitio web de Suárez Jiménez Servicios Legales y Consultorías S.A.S.

## Estructura del proyecto

```
suarez-jimenez-web/
├── index.html         → estructura y contenido de la página (en la raíz, listo para publicar)
├── css/
│   └── styles.css     → todos los estilos (colores, tipografía, layout)
├── js/
│   └── script.js       → interactividad (menú, scroll, formulario, animaciones)
├── img/                → aquí van las fotos del equipo cuando las tengan
└── README.md
```

## Cómo abrirlo en Visual Studio Code

1. Abre VS Code.
2. Ve a **Archivo → Abrir carpeta...** y selecciona la carpeta `suarez-jimenez-web`.
3. Instala la extensión **Live Server** (de Ritwick Dey) desde el panel de extensiones.
4. Clic derecho sobre `index.html` → **"Open with Live Server"** (o el botón "Go Live" abajo a la derecha).

## Cómo editar los textos

- Todo el contenido (títulos, párrafos, datos de contacto) está en `index.html`, organizado por secciones (`<section id="servicios">`, `<section id="equipo">`, etc.).
- Los colores y tipografía están centralizados en el bloque `:root { ... }` al inicio de `css/styles.css` — cambiar una variable ahí actualiza todo el sitio.

## Publicar el sitio

Esta carpeta completa se sube tal cual a Vercel o Netlify (arrastrando la carpeta o conectándola a un repositorio de GitHub). No necesita ningún paso de compilación: son archivos HTML, CSS y JS listos para servir.

## Pendiente antes de producción

- Conectar el formulario de contacto (al final de `js/script.js`) a un servicio real como Formspree, en vez del `mailto:` actual.
- Reemplazar los textos de "Política de privacidad" y "Términos y condiciones" del pie de página por los documentos legales reales de la firma.
- Agregar fotos reales del equipo en `img/` cuando estén disponibles.
