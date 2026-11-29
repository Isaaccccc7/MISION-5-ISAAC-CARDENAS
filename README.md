# Getafe CF · Pixel Perfect

## M5 · Tailwind CSS v4

Landing page del Getafe Club de Fútbol desarrollada con React y Tailwind CSS v4. Presenta una página del club con navegación, información sobre el equipo, noticias y un diseño responsive con modo oscuro.

## Cómo probarlo

Instala las dependencias: npm install

Arranca el servidor de desarrollo: npm run dev

Abre la dirección que indica la terminal (http://localhost:5173).

Verás una landing page dedicada al Getafe CF, con su escudo, una presentación principal, información sobre el club, secciones de noticias y un pie de página. También puedes cambiar entre el modo claro y oscuro mediante el botón Tema de la navegación.

## Uso de IA

Usé ChatGPT revisando el proyecto por partes.

"Ayúdame a configurar Tailwind CSS v4 utilizando la configuración CSS-first, con @import y @theme, sin utilizar tailwind.config.js. Quiero crear un sistema de diseño con los colores azulones del Getafe CF".

"Ayúdame a construir una landing page del Getafe CF con React y Tailwind CSS, separando la navegación, el Hero y el Footer en componentes sencillos".

"Ayúdame a revisar las clases de Tailwind de mi proyecto para que la página sea responsive y se adapte correctamente a móviles, tablets y escritorio".

Fui incorporando los cambios por partes y comprobando la aplicación en el navegador. También utilicé la IA para solucionar errores en las importaciones de los componentes y para incorporar el escudo del Getafe CF en la navegación.

## Autopsia

Utilizo la configuración CSS-first de Tailwind CSS v4 mediante @import y @theme en vez de utilizar un archivo tailwind.config.js. Elegí esta configuración porque permite definir los colores personalizados directamente en CSS.

Organizo la interfaz en componentes (Navbar, Hero y Footer) en vez de concentrar toda la página en un único componente. Así puedo separar las distintas partes de la web y mantener el código más organizado.

Utilizo Flexbox y Grid para distribuir los elementos. Elegí Flexbox para la navegación y la distribución del Hero, mientras que Grid permite organizar las tarjetas de información y noticias.

Implemento el modo oscuro mediante dark: y una clase dark en el elemento HTML. De esta forma puedo cambiar los colores de la interfaz sin duplicar los componentes.

Añado una animación de entrada personalizada mediante @keyframes, registrada como utilidad en @theme, para animar la aparición de la sección principal.
