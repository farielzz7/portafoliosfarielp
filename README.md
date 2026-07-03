# Generador de Portafolios Profesionales para Devs

Una herramienta construida con Astro, React y Tailwind CSS diseñada para ayudar a desarrolladores (especialmente juniors y estudiantes de Latinoamérica) a crear un portafolio web profesional en cuestión de minutos.

## ¿Qué problema resuelve y para quién?
Crear un portafolio desde cero puede ser abrumador. Elegir la tecnología, diseñar la interfaz, redactar el contenido y asegurar que cumpla con los estándares de los reclutadores toma tiempo valioso. Esta herramienta resuelve esto al ofrecer:
- Formulario estructurado con **consejos en tiempo real** de reclutadores.
- **Vista previa en vivo** con múltiples plantillas.
- Descarga instantánea de un **proyecto Astro funcional y optimizado**, listo para desplegar.

## ¿Por qué Astro, React y Tailwind?
- **Astro**: Genera HTML estático por defecto, asegurando un rendimiento 100/100 en Lighthouse. Es perfecto para portafolios porque envía cero JavaScript al cliente (a menos que se use explícitamente).
- **React**: Se utiliza únicamente como "Isla" (Island Architecture) en el generador para manejar la interactividad compleja del formulario, la importación de GitHub y la vista previa en vivo usando estado global (`zustand`).
- **Tailwind CSS**: Permite estilizar rápidamente y mantener un diseño consistente, moderno y responsivo sin salir del HTML.

## Instalación y Prueba Local

1. Clona o descarga este repositorio.
2. Abre la terminal en la carpeta del proyecto.
3. Instala las dependencias:
   \`\`\`bash
   npm install
   \`\`\`
4. Ejecuta el servidor de desarrollo:
   \`\`\`bash
   npm run dev
   \`\`\`
5. Abre \`http://localhost:4321\` en tu navegador.

## Retos Resueltos
- **Generación dinámica de un proyecto Astro en el cliente**: Se utilizó \`jszip\` para empaquetar una estructura válida de Astro completamente en el navegador (incluyendo \`package.json\`, \`astro.config.mjs\` y la plantilla elegida) sin depender de un backend.
- **Importación desde GitHub**: Se implementó la API pública de GitHub para traer repositorios y ahorrarle tiempo al usuario llenando los proyectos.
- **Estado compartido**: Uso de \`zustand\` para que el formulario (React) y la vista previa (React) se mantengan sincronizados sin prop-drilling excesivo.

## Mejoras a Futuro
- Autenticación con GitHub para importar repositorios privados y evitar límites de la API pública.
- Exportación directa a Vercel o Netlify mediante sus respectivas APIs.
- Más plantillas y personalización de la paleta de colores.
- Soporte para i18n (generar el portafolio en inglés y español simultáneamente).

## Despliegue del código generado
El archivo \`.zip\` descargado contiene un proyecto listo. Solo descomprímelo, súbelo a GitHub y conéctalo a Vercel, Netlify o Cloudflare Pages. El comando de compilación es \`npm run build\` y el directorio de salida es \`dist/\`.
# Modificación de prueba
