# Pilar de Oro · Chocolate Artesanal Premium

¡Bienvenido al repositorio oficial de **Pilar de Oro**! Este proyecto es una plataforma web e-commerce diseñada para una marca de chocolate artesanal premium originaria de **Montería, Córdoba (Colombia)**. La web combina una maquetación semántica y un diseño visualmente atractivo con componentes interactivos modernos en JavaScript.

---

## 📋 Características del Proyecto

*   **Maquetación Semántica Avanzada:** Estructura limpia utilizando etiquetas semánticas de HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer()`) para optimizar la accesibilidad y el SEO.
*   **Diseño Fluido y Responsivo:** CSS nativo adaptado con *Media Queries* para garantizar una navegación perfecta desde dispositivos móviles pequeños hasta pantallas de escritorio.
*   **Carrusel Premium:** Banner interactivo en la página de inicio con transiciones fluidas de imágenes y soporte para navegación manual y automática (Autoplay).
*   **Filtros en Tiempo Real:** El catálogo de productos permite filtrar dinámicamente por la línea de producción (Tradicional o Gourmet) y por gramajes, incluyendo animaciones de entrada.
*   **Sistema de Modales y Detalle:** Vista previa interactiva de los productos con modales dinámicos generados desde JavaScript y una página dedicada para la vista ampliada de recursos.
*   **Efecto Enfoque Avanzado (Card Focus):** Interactividad con zoom-on-click que resalta el producto seleccionado sobre una capa oscura translúcida.
*   **Formulario Validado:** Sistema riguroso de validación en el formulario de contacto para asegurar la calidad de la información recopilada en el frontend.

---

## 📂 Estructura del Proyecto

El código está organizado de manera modular y limpia bajo la siguiente jerarquía de archivos:

```text
├── index.html           # Página de inicio (Carrusel, Categorías y Destacados)
├── recursos.html        # Catálogo completo con barra lateral de filtros
├── nosotros.html        # Historia de la marca y Formulario de Contacto
├── detalles.html        # Vista ampliada y detalles técnicos del producto seleccionado
├── css/
│   ├── styles.css       # Estilos base, grillas globales, cabecera y pie de página
│   └── styles_2.css      # Estilos del carrusel, efectos avanzados y secciones específicas
├── js/
│   ├── menu.js          # Control del menú hamburguesa interactivo para móviles
│   ├── carousel.js      # Lógica del carrusel automático y manual de la cabecera
│   ├── card.js          # Control de eventos para el zoom de tarjetas de productos
│   └── resources.js     # Base de datos simulada, filtrado, modales y validación del formulario
└── asset/               # Recursos gráficos (Imágenes de productos, logos y banners)
🛠️ Tecnologías Utilizadas
HTML5: Estructuración del contenido con marcado 100% semántico.

CSS3 Nativo: Uso de Variables CSS, Grid Layout, Flexbox y Animaciones personalizadas.

JavaScript (ES6+): Manipulación del DOM, lógica de estados y validaciones nativas de manera asíncrona (defer).

Font Awesome (v6.5.1): Iconografía para redes sociales y elementos de la interfaz.

⚙️ Componentes Destacados del Sistema
1. Base de Datos de Productos (Simulada)
Los productos se gestionan de manera centralizada en un arreglo de objetos dentro de resources.js. Cada elemento cuenta con propiedades detalladas como:

id, title, price (formateado localmente a pesos colombianos $), category (tradicional / gourmet), size (50g, 100g, 250g, 500g), description, image y details.

2. Formulario de Contacto con Validación Segura
El formulario evalúa dinámicamente los campos mediante expresiones regulares nativas (RegEx):

Nombre: Requiere mínimo 3 caracteres y restringe la entrada únicamente a letras y espacios.

Correo Electrónico: Formato de patrón electrónico estándar estricto.

Mensaje: Obligatorio con una longitud mínima de 10 caracteres para evitar spam.

Manejo de Errores: En caso de inconsistencias, se inyecta dinámicamente un banner de alerta con persistencia de 5 segundos.

3. Botón Flotante de WhatsApp
Para mejorar la conversión y la atención directa al cliente, se implementó un botón interactivo fijo en la esquina inferior derecha que conecta instantáneamente con la línea de atención de la marca (3114056665).

🚀 Instalación y Despliegue
Para ejecutar y previsualizar este proyecto en tu entorno local no necesitas dependencias externas ni compiladores:

Clona este repositorio o descarga los archivos en tu máquina:
git clone [https://github.com/tu-usuario/pilar-de-oro.git](https://github.com/tu-usuario/pilar-de-oro.git)
Abre el proyecto en tu editor de código preferido (ej. Visual Studio Code).

Utiliza una extensión de servidor local como Live Server para levantar el archivo index.html. Esto asegurará que las rutas absolutas y relativas de los scripts y estilos carguen correctamente.

👤 Autor
Francisco Navarro — Desarrollo Web & Maquetación

© 2026 Francisco Navarro. Todos los derechos reservados.