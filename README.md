# FLUG — Portfolio

Landing page de FLUG, marca personal de Rodrigo y estudio creativo independiente.

## Dirección visual

- Base oscura, con hero expresivo y acentos amarillo/naranja.
- Portfolio sobre fondo claro para que cada trabajo conserve su identidad.
- Proyectos abiertos en modales semitransparentes con desenfoque.
- Diseño responsive, pensado primero para móviles.
- Las imágenes SVG incluidas son **mockups de muestra**, no trabajos reales.

## Requisitos

- Node.js 20.9 o superior
- npm

## Ejecutar localmente

```bash
npm install
npm run dev
```

Abrir http://localhost:3000

## Estructura

```text
app/
  page.tsx                 Página principal
  globals.css              Estilos y responsive
  studio/[[...tool]]/      Sanity Studio integrado en /studio
components/
  FlugHome.tsx             Landing, filtros y modales
lib/
  projects.ts              Contenido de muestra
sanity/
  schemas/project.ts       Modelo editable de proyectos
sanity.config.ts           Configuración de Sanity
public/images/
  flug-logo.webp           Logo original proporcionado
  flug-logo-black.webp     Variante negra proporcionada
  project-*.svg            Mockups temporales
```

## Contenido de muestra

Los cinco proyectos de `lib/projects.ts` son demostrativos. Reemplazarlos por trabajos reales de Rodrigo antes de publicar la web.

Para cambiar los datos, editar `lib/projects.ts`. Cada proyecto tiene:
- `title`
- `category`
- `year`
- `description`
- `cover`
- `accent`
- `detail`
- `tags`

## Sanity (opcional en esta primera etapa)

La landing funciona sin configurar Sanity. Primero podemos ajustar el diseño y reemplazar los contenidos de muestra.

Cuando creemos el proyecto FLUG en Sanity:

1. Copiar `.env.example` como `.env.local`.
2. Completar `NEXT_PUBLIC_SANITY_PROJECT_ID`.
3. Confirmar el dataset, normalmente `production`.
4. Instalar dependencias (`npm install`).
5. Reiniciar el servidor.
6. Configurar el mismo `projectId` y `dataset` en `sanity.config.ts`.

El Studio queda preparado en `/studio`. El esquema inicial incluye proyectos, categoría, portada, galería, año y orden.

> En esta versión inicial, la web usa datos locales (`lib/projects.ts`). La conexión de lectura a Sanity queda como siguiente etapa para no bloquear el trabajo visual por credenciales o configuración del proyecto.

## Antes de publicar

- Cambiar `hola@flug.studio` por el correo real de Rodrigo en `components/FlugHome.tsx`.
- Cambiar los enlaces de Instagram y Behance por los perfiles reales.
- Sustituir proyectos de muestra y sus mockups.
- Configurar dominio y metadatos definitivos en `app/layout.tsx`.
- Configurar las variables de entorno de Sanity cuando integremos el CMS.
- Ejecutar `npm run build` para validar el build de producción.

## Próximos pasos sugeridos

1. Revisar visualmente la landing en desktop y móvil.
2. Ajustar textos y personalidad verbal de FLUG.
3. Reemplazar mockups por trabajos reales.
4. Conectar la lectura de proyectos con Sanity.
5. Terminar el formulario/contacto y SEO.
6. Publicar en Vercel.
