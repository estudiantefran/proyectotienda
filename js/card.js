document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.product-card');

    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Evita que se active el zoom si el usuario hace clic en el botón de compra o favoritos
            if (e.target.closest('.buy-button') || e.target.closest('.wishlist-btn')) {
                return;
            }

            // Si la tarjeta ya está activa, la encoge. Si no, activa esta y encoge el resto.
            if (card.classList.contains('card-focused')) {
                card.classList.remove('card-focused');
                document.body.classList.remove('overlay-active');
            } else {
                // Limpia cualquier otra tarjeta activa primero
                cards.forEach(c => c.classList.remove('card-focused'));
                
                card.classList.add('card-focused');
                document.body.classList.add('overlay-active');
            }
        });
    });

    // Cerrar la tarjeta activa al hacer clic fuera de ella (en el fondo)
    document.addEventListener('click', (e) => {
        if (document.body.classList.contains('overlay-active') && !e.target.closest('.product-card')) {
            cards.forEach(c => c.classList.remove('card-focused'));
            document.body.classList.remove('overlay-active');
            setTimeout(() => {
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
}, 100);
        }
    });
});
