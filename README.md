# EMT International — Web Oficial Erasmus+

Proyecto web estático desarrollado en **HTML5, CSS3 y JavaScript puro** para el programa internacional Erasmus+ del **Institut Escola Municipal del Treball (EMT Granollers)**, inspirado en la identidad visual de [institutemt.cat](https://www.institutemt.cat/) y conectado con [@emtinternational](https://www.instagram.com/emtinternational/).

## Estructura de carpetas

```text
emt-erasmus-web/
├── index.html                  # Página principal completa y semántica
├── css/
│   └── styles.css              # Diseño responsive, variables de color EMT y animaciones
├── js/
│   └── main.js                 # Menú móvil, animaciones al scroll y visor modal (lightbox)
├── assets/
│   └── img/
│       └── instagram/          # Guarda aquí las fotos descargadas de @emtinternational
├── docs/                       # Carpeta preparada para futuros PDFs de Documentación
└── README.md                   # Esta guía rápida
```

## Cómo añadir las imágenes reales de @emtinternational

Como las webs estáticas sin servidores de pago ni claves API no pueden descargar automáticamente fotos privadas/protegidas de Instagram, los archivos `post-1.svg` a `post-6.svg` funcionan como marcadores visuales limpios:

1. Descarga 6 imágenes de las publicaciones de `https://www.instagram.com/emtinternational/`.
2. Guárdalas en la carpeta `assets/img/instagram/` (por ejemplo: `post-1.jpg`, `post-2.jpg`, etc.).
3. Abre `index.html` en **Visual Studio Code** y cambia `.svg` por `.jpg` (o `.webp`) tanto en `<img src="...">` como en `data-img="..."`.

## Cómo añadir futuros documentos en la sección Documentación

1. Coloca tus archivos PDF dentro de la carpeta `docs/` (por ejemplo `docs/convocatoria-erasmus.pdf`).
2. En `index.html`, dentro de la sección `<section id="documentacion">`, añade un enlace:
   ```html
   <a href="docs/convocatoria-erasmus.pdf" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Descargar PDF</a>
   ```
