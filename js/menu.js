document.addEventListener('DOMContentLoaded', function () {
    const toggleButton = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (!toggleButton || !mainNav) return;

    toggleButton.addEventListener('click', function () {
        const isOpen = mainNav.classList.toggle('active');
        toggleButton.classList.toggle('active', isOpen);
        toggleButton.setAttribute('aria-expanded', isOpen);
    });
});
