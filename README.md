# La Hornera de Mario — web multipágina

Plantilla estática organizada para editar con Visual Studio Code y publicar en GitHub Pages o Cloudflare Pages.

## Estructura

```text
la-hornera-de-mario/
├── index.html
├── pages/
│   ├── nosotros.html
│   ├── pasteleria.html
│   ├── panaderia.html
│   ├── cafeteria.html
│   └── visitanos.html
└── assets/
    ├── css/ (main.css, pages.css, cafeteria.css, panaderia.css, portadas.css, visitanos.css)
    ├── js/ (main.js, cafeteria.js)
    └── images/ (imágenes reemplazables)
```

## Dónde editar
- `index.html`: página de inicio.
- `pages/nosotros.html`: historia y presentación.
- `pages/pasteleria.html`: galería de productos.
- `pages/panaderia.html` y `pages/cafeteria.html`: secciones respectivas.
- `pages/visitanos.html`: dirección, mapa y redes.
- `assets/css/main.css`: estilos compartidos y diseño responsive.
- `assets/css/pages.css`: estilos de páginas interiores.
- `assets/js/main.js`: menú móvil y año del footer.
- `assets/images/`: sustituye los SVG de muestra por fotos reales.

## Cambiar imágenes
Sustituye los archivos de `assets/images/` manteniendo sus nombres y extensiones para no tocar el código. Si vas a usar JPG o WebP, actualiza también las rutas en HTML y CSS. Para la galería de pastelería, las fotos están en `assets/images/pasteleria/fotos/`.

## Antes de publicar
Confirma dirección, horarios, teléfono y redes. Cambia todas las imágenes de muestra por fotografías autorizadas del negocio. Añade aviso de privacidad y páginas legales si corresponden.

## Packs Sorpresa
Esta versión es informativa y estática: no incluye todavía reservas, inventario ni notificaciones reales. Esa funcionalidad debe añadirse en una fase posterior con un servicio de backend seguro.


**Logo oficial:** se ha incorporado el archivo `assets/images/logo-hornera.jpg`, proporcionado por el negocio, en la cabecera y el pie de todas las páginas. La paleta se ha ajustado al granate y dorado de la primera propuesta.


## Galería de Pastelería
La página `pages/pasteleria.html` utiliza fotografías del negocio agrupadas en vitrina, tartas, bollería y pastas, temporada y encargos. En escritorio se muestran tres o cuatro columnas y en móviles dos. Las fotos se pueden ampliar pulsando sobre ellas (flechas para cambiar de imagen, Escape para cerrar). La galería funciona también sin JavaScript como enlaces a las fotos.

### Añadir una fotografía propia
1. Convierte la fotografía a WebP, con el lado mayor de unos 1250 px y una calidad de alrededor de 79. Conserva el original fuera del sitio web.
2. Sube el archivo a la subcarpeta adecuada de `assets/images/pasteleria/fotos/`: `vitrina`, `tartas`, `bolleria`, `temporada` o `encargos`.
3. En `pages/pasteleria.html`, copia un bloque `<figure class="pastry-photo">` de la sección correspondiente. Actualiza la ruta en el enlace y la imagen, las dimensiones reales, `alt`, `aria-label`, `data-caption` y el texto de `<figcaption>`.
4. Si necesitas ajustar el recorte de la miniatura, cambia `--photo-y` (0% arriba, 100% abajo). El visor muestra la imagen completa.
5. Evita repetir fotografías entre las galerías y no publiques nombres de clientes sin permiso. Actualiza los productos de temporada según disponibilidad.

Los estilos de Pastelería y Nosotros están en `assets/css/editorial.css`; el visor se controla desde `assets/js/pasteleria.js`. Los SVG y las notas antiguas se mantienen en el repositorio, pero ya no se muestran en la galería.

### Fotos en las demás páginas
Las páginas interiores utilizan fotografías reales de portada. En Pastelería, Panadería, Cafetería y Visítanos se usa una imagen `interior-hero-image`; Nosotros tiene un retrato completo en un diseño dividido. Actualiza `src`, dimensiones y `alt` cuando cambies una foto.

Consejo: conserva siempre una copia de las imágenes originales y usa fotos propias del negocio con permiso para publicarlas.


## Galerías preparadas de panadería y cafetería

### Panadería
- Portada: `assets/images/panaderia.jpg`. Se utiliza la misma portada panorámica que Cafetería, con encuadre específico de los panes y texto a la derecha en escritorio. En móviles, la fotografía muestra más filas y el texto queda debajo; el encuadre se controla con las variables de `.interior-hero--bread` en `assets/css/portadas.css`. Si cambias la foto, revisa sus dimensiones y el texto alternativo en `pages/panaderia.html`.
- Proveedores y días de suministro: se editan en `pages/panaderia.html`; los logotipos se guardan en `assets/images/panaderia/proveedor-prado.jpg` y `assets/images/panaderia/proveedor-jesus-heras.jpg`. Son muestras obtenidas de las páginas oficiales ([Prado](https://www.facebook.com/panaderiaprado/), [Jesús Heras](https://www.panaderiajesusheras.es/)); antes de publicar en producción, confirma con los proveedores el uso de sus logotipos y sustitúyelos por los archivos originales si los facilitan.
- Encargos: el enlace de WhatsApp incluye un mensaje preparado con día de recogida, tipo de pan y cantidad; el enlace telefónico utiliza el mismo número que Visítanos. Si cambia el número, actualiza ambos HTML. Los SVG de la antigua galería se conservan en el repositorio, pero ya no se muestran.

### Cafetería
- Portada: `assets/images/cafeteria.jpg`.
- Carta de desayunos: `assets/images/cafeteria/desayunos.png`. Para actualizarla, sustituye ese archivo con el mismo nombre o actualiza las cuatro referencias a la carta en `pages/cafeteria.html` (enlaces e imágenes); revisa también la lista de desayunos y los textos alternativos. Mantén las dimensiones de las etiquetas de imagen acordes al archivo nuevo.
- Galería: conserva las fotos de tortilla, tostada y croissant relleno. Para añadir otra, sube la foto a `assets/images/cafeteria/`, copia un bloque `<article class="product-card">` de la galería en `pages/cafeteria.html`, cambia la ruta, dimensiones, texto alternativo y título. Usa un valor único de `data-photo-slot`. La cuadrícula se adapta a la cantidad de tarjetas automáticamente.
- Los estilos y las interacciones propios de esta página están en `assets/css/cafeteria.css` y `assets/js/cafeteria.js`. Los SVG de muestra se conservan en el repositorio, pero no se muestran en la galería de cafetería.


## Páginas legales y privacidad
Se han añadido `pages/aviso-legal.html`, `pages/privacidad.html` y `pages/cookies.html`, enlazadas desde el pie de página. Son plantillas y contienen campos `[AÑADIR]`: no se deben considerar terminadas hasta que el titular legal del negocio aporte y verifique los datos. La política de cookies debe revisarse tras desplegar la web y siempre que se incorporen servicios nuevos.

## Seguridad en GitHub Pages
Consulta `SECURITY.md`. Activa HTTPS en Settings → Pages, protege tu cuenta GitHub con 2FA/passkeys y no publiques secretos ni datos de clientes. GitHub Pages no permite configurar libremente cabeceras HTTP de seguridad; HTTPS no significa que el sitio sea invulnerable. Visítanos incluye un mapa de Google Maps y un enlace directo para abrir la ubicación. Se han retirado las fuentes de Google externas para reducir llamadas a terceros.


## Antes de publicar (importante)
- Revisa que el teléfono, correo, Instagram, dirección y ubicación de `pages/visitanos.html` sigan siendo correctos.
- Completa nombre y apellidos, NIF, dirección confirmada, correo y teléfono en las páginas legales. No publiques los campos entre corchetes.
- El mapa de Google Maps está incrustado y carga contenido de terceros. Revisa si debe bloquearse hasta consentimiento antes de publicar.
- Google Analytics y publicidad NO están instalados. Si se añaden, actualiza privacidad/cookies e implementa consentimiento previo para etiquetas no esenciales.


## Componentes comunes y datos de contacto

- La cabecera y el pie están insertados directamente en cada página HTML para evitar problemas de carga con el alojamiento estático. `assets/js/main.js` controla el menú móvil y actualiza el año.
- En `pages/visitanos.html`, las tarjetas de contacto contienen los enlaces directos. Para actualizar el teléfono, cambia el enlace `tel:+34641232108`, el número visible y el número de WhatsApp en `https://wa.me/34641232108?text=...` (formato internacional, sin signo + ni espacios).
- El texto preescrito de WhatsApp va en el parámetro `text` del enlace, codificado para URL. El cliente puede modificarlo antes de enviarlo. Para actualizarlo, usa `encodeURIComponent` en la consola del navegador y sustituye el valor completo de `text`.
- El correo figura en el enlace `mailto:` y en el texto de su tarjeta. El enlace y el nombre de usuario de Instagram también se pueden editar en el mismo HTML.
- Los estilos de las tarjetas y el mapa están en `assets/css/visitanos.css`.
- Portada de Inicio: `assets/images/principal.jpg`. Se muestra completa; si cambias la tarjeta, actualiza sus dimensiones y texto alternativo en `index.html`.
- Portada de Visítanos: `assets/images/hornera.webp` (fachada). Nosotros utiliza `assets/images/nosotros.jpg` (retrato completo) y `assets/images/nosotros/obrador.webp` (foto del trabajo). Los estilos de Nosotros están en `assets/css/editorial.css`. Cafetería, Pastelería, Panadería y Visítanos comparten `assets/css/portadas.css` para el encuadre de sus portadas. Inicio mantiene la tarjeta completa sobre fondo crema.
- El favicon utiliza `assets/images/logo-hornera.jpg`. Si se cambia el logotipo, actualiza esa imagen o la referencia del favicon en todas las páginas.
- Las imágenes de productos de pastelería están en `assets/images/pasteleria/`.
- La ubicación enlazada en Google Maps es el enlace compartido proporcionado. El mapa incrustado utiliza la URL de Google Maps construida a partir de ese enlace; verifica visualmente la ubicación tras publicar, ya que Google puede cambiar el comportamiento de las URL compartidas.

- Portada de Pastelería: `assets/images/pasteleria/portada.webp`, versión optimizada de la fotografía de vitrina. La foto de la persona en Nosotros se muestra completa, sin recortes. El enlace de WhatsApp de encargos de Pastelería está en `pages/pasteleria.html`; actualízalo si cambia el número.
