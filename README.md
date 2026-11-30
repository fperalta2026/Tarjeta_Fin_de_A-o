# Tarjeta de Navidad y Año Nuevo

Tarjeta interactiva para Mariet y Fabian. Se ejecuta como un sitio estático con HTML, CSS y JavaScript, sin librerías ni recursos externos.

## Archivos

- index.html: estructura y contenido de la tarjeta.
- style.css: presentación adaptable, animaciones y estilos de movimiento reducido.
- script.js: apertura, música, confeti, repetición y uso compartido.
- Navidad2026.jpg: fotografía original.
- Feliz_Navidad.mpeg: archivo de audio original.

Los dos recursos multimedia deben conservar estos nombres y permanecer junto a los archivos del sitio.

## Uso local

Abre index.html en un navegador moderno. Pulsa “Abrir la sorpresa” para mostrar la tarjeta. La música intenta comenzar después de esa interacción; si el navegador la bloquea o no admite su formato, usa el control de reproducción y revisa el mensaje de estado.

El audio se conserva con su nombre original, Feliz_Navidad.mpeg. La inspección de la cabecera encontró metadatos ID3 y fotogramas MPEG Audio Layer III (MP3), aunque la extensión sea .mpeg. Se especifica el tipo de audio MPEG al cargarlo; aun así, comprueba la reproducción en los navegadores que quieras admitir. No se ha convertido ni renombrado el archivo.

## Publicar en GitHub Pages

1. Crea un repositorio de GitHub.
2. Sube juntos index.html, style.css, script.js, README.md, Navidad2026.jpg y Feliz_Navidad.mpeg.
3. En el repositorio, abre Settings → Pages.
4. En Build and deployment, selecciona Deploy from a branch, elige la rama y la carpeta raíz, y guarda.
5. Espera a que GitHub Pages indique la URL pública.
6. Abre la URL y comprueba la imagen, la música, la apertura animada y los controles en teléfono y computadora.

La tarjeta usa rutas relativas para funcionar tanto en la carpeta del proyecto como en una página de GitHub Pages.

## Antes de hacerla pública

Confirma que tienes permiso para distribuir públicamente la fotografía y la canción. No publiques el repositorio ni habilites GitHub Pages hasta contar con esa autorización.
