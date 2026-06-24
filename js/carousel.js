document.addEventListener('DOMContentLoaded', function () {
    // Seleccionamos todos los elementos necesarios del carrusel
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    
    // Si el carrusel no existe en la página actual, detenemos la ejecución para evitar errores
    if (slides.length === 0) return;

    let currentSlide = 0;
    let slideInterval;
    const TIME_BEFORE_NEXT_SLIDE = 5000; // Tiempo en milisegundos (5 segundos)

    /**
     * Cambia la diapositiva visible según el índice provisto
     * @param {number} index - El número de la diapositiva a mostrar
     */
    function goToSlide(index) {
        // 1. Quitamos la clase 'active' de la diapositiva y el punto actual
        slides[currentSlide].classList.remove('active');
        if (dots.length > 0) {
            dots[currentSlide].classList.remove('active');
        }

        // 2. Calculamos el nuevo índice de forma cíclica (del último pasa al primero y viceversa)
        currentSlide = (index + slides.length) % slides.length;

        // 3. Añadimos la clase 'active' a la nueva diapositiva y al nuevo punto
        slides[currentSlide].classList.add('active');
        if (dots.length > 0) {
            dots[currentSlide].classList.add('active');
        }
    }

    // Funciones directas para avanzar o retroceder
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    // --- MANEJO DE EVENTOS (INTERACCIÓN DEL USUARIO) ---

    // Clic en la flecha derecha (Siguiente)
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetTimer(); // Reinicia el temporizador automático para no interrumpir al usuario
        });
    }

    // Clic en la flecha izquierda (Anterior)
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetTimer();
        });
    }

    // Clic en cualquiera de los círculos (Dots)
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetTimer();
        });
    });

    // --- TEMPORIZADOR AUTOMÁTICO (AUTOPLAY) ---

    // Inicia el cambio de imágenes automático
    function startTimer() {
        slideInterval = setInterval(nextSlide, TIME_BEFORE_NEXT_SLIDE);
    }

    // Detiene y vuelve a iniciar el temporizador (evita que pase de foto justo tras un clic manual)
    function resetTimer() {
        clearInterval(slideInterval);
        startTimer();
        
    }

    // Arrancamos el carrusel automático al cargar la página
    startTimer();
});