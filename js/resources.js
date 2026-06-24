/**
 * ====================================================================
 * GESTIÓN DE RECURSOS Y VALIDACIONES
 * ====================================================================
 */

// =====================================================================
// 1. DATOS DE RECURSOS (Base de datos simulada)
// =====================================================================
const recursos = [
    {
        id: 1,
        title: 'Chocolate Costeño 50g',
        price: 6500,
        category: 'tradicional',
        size: '50g',
        description: 'Chocolate artesanal tradicional costeño 50g. Sabor clásico con toque de maíz cariaco.',
        image: './asset/choco50gr.jpeg',
        details: 'Elaborado con cacao seleccionado y maíz cariaco. Presentación premium en empaque artesanal.'
    },
    {
        id: 2,
        title: 'Chocolate Costeño 100g',
        price: 11500,
        category: 'tradicional',
        size: '100g',
        description: 'Chocolate artesanal tradicional costeño 100g. Tamaño perfecto para disfrutar.',
        image: './asset/choco100gr.jpeg',
        details: 'Chocolate premium con 100g de puro sabor costeño. Ideal para regalar.'
    },
    {
        id: 3,
        title: 'Chocolate Costeño 250g',
        price: 24000,
        category: 'tradicional',
        size: '250g',
        description: 'Chocolate artesanal tradicional costeño 250g. Formato familiar.',
        image: './asset/choco250gr.jpeg',
        details: 'Presentación grande, ideal para compartir. Sabor intenso y tradicional.'
    },
    {
        id: 4,
        title: 'Chocolate Gourmet 70% Cacao 100g',
        price: 15000,
        category: 'gourmet',
        size: '100g',
        description: 'Chocolate premium gourmet con 70% de cacao puro. Sabor intenso.',
        image: './asset/presentacion70p.jpeg',
        details: 'Elaborado con cacao de alta calidad. Experiencia gourmet en cada bocado.'
    },
    {
        id: 5,
        title: 'Chocolate Gourmet 85% Cacao 100g',
        price: 18000,
        category: 'gourmet',
        size: '100g',
        description: 'Chocolate gourmet con 85% de cacao. Para amantes del chocolate intenso.',
        image: './asset/presentacionbarra.jpeg',
        details: '85% cacao puro, sabor sofisticado y notas de amargura elegante.'
    },
    {
        id: 6,
        title: 'Chocolate Gourmet 92% Cacao 50g',
        price: 14000,
        category: 'gourmet',
        size: '50g',
        description: 'Chocolate extremo con 92% de cacao. Edición limitada.',
        image: './asset/presentacionbarra2.jpeg',
        details: 'Máxima concentración de cacao. Sólo para verdaderos apasionados.'
    },
    {
    id: 7,
    title: 'Chocolate Costeño 500g',
    price: 42000,
    category: 'tradicional',
    size: '500g',
    description: 'Chocolate artesanal tradicional costeño 500g. Presentación familiar ideal para compartir y preparar múltiples tazas.',
    image: './asset/choco500gr.jpeg',
    details: 'Elaborado con cacao seleccionado y maíz cariaco. Rendimiento aproximado de 20 a 25 tazas. Ideal para familias y negocios.'
}
];

// =====================================================================
// 2. FILTRAR RECURSOS POR CATEGORÍA
// =====================================================================
function filterResourcesByCategory() {
    const checkboxes = document.querySelectorAll('input[data-filter]');
    const productCards = document.querySelectorAll('.product-card');
    
    // Obtener categorías y tamaños seleccionados
    const selectedCategories = [];
    const selectedSizes = [];
    
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            const filterType = checkbox.getAttribute('data-filter');
            const filterValue = checkbox.getAttribute('value');
            
            if (filterType === 'category') {
                selectedCategories.push(filterValue);
            } else if (filterType === 'size') {
                selectedSizes.push(filterValue);
            }
        }
    });
    
    // Si no hay selecciones, mostrar todo
    const showAll = selectedCategories.length === 0 && selectedSizes.length === 0;
    
    // Filtrar y mostrar/ocultar tarjetas
        productCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        const cardSize = card.getAttribute('data-size');
        
    let categoryMatch =
    selectedCategories.length === 0 ||
    selectedCategories.includes(cardCategory);

let sizeMatch =
    selectedSizes.length === 0 ||
    selectedSizes.includes(cardSize);

let shouldShow = categoryMatch && sizeMatch;
        
        // Mostrar/ocultar tarjeta con animación
        if (shouldShow) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.3s ease-in';
        } else {
            card.style.display = 'none';
        }
    });
}

// =====================================================================
// 3. MOSTRAR VISTA DETALLADA DE UN RECURSO
// =====================================================================
function showResourceDetail(resourceId) {
    const resource = recursos.find(r => r.id === resourceId);
    
    if (!resource) {
        console.error('Recurso no encontrado');
        return;
    }
    
    // Crear modal de detalle
    const modal = document.createElement('div');
    modal.className = 'resource-detail-modal';
    modal.id = `modal-${resourceId}`;
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeResourceDetail(${resourceId})"></div>
        <div class="modal-content">
            <button class="modal-close" onclick="closeResourceDetail(${resourceId})">✕</button>
            
            <div class="modal-body">
                <div class="modal-image">
                    <img src="${resource.image}" alt="${resource.title}" style="max-width: 100%; border-radius: 0.8rem;">
                </div>
                
                <div class="modal-info">
                    <h2 style="color: #271807; margin-bottom: 1rem;">${resource.title}</h2>
                    
                    <div class="detail-specs" style="margin-bottom: 1.5rem; padding: 1rem; background: #f4eade; border-radius: 0.8rem;">
                        <p><strong>Categoría:</strong> ${resource.category === 'tradicional' ? 'Chocolate Tradicional' : 'Chocolate Gourmet'}</p>
                        <p><strong>Tamaño:</strong> ${resource.size}</p>
                        <p><strong>Precio:</strong> $${resource.price.toLocaleString('es-CO')}</p>
                    </div>
                    
                    <p style="color: #564236; line-height: 1.6; margin-bottom: 1rem;">
                        ${resource.description}
                    </p>
                    
                    <div class="detail-full" style="padding: 1rem; background: #fff7ed; border-left: 4px solid #c79a3f; margin-bottom: 1.5rem;">
                        <h4 style="color: #271807; margin-bottom: 0.5rem;">Detalles Completos:</h4>
                        <p style="color: #564236;">${resource.details}</p>
                    </div>
                    
                    <div class="detail-actions" style="display: flex; gap: 1rem;">
                        <button onclick="addToCart(${resourceId})" class="buy-button" style="flex: 1; padding: 1rem; border: none; border-radius: 4px; cursor: pointer;">
                            AÑADIR AL CARRITO
                        </button>
                        <button onclick="addToWishlist(${resourceId})" style="flex: 0 0 auto; padding: 1rem 1.5rem; background: #f4eade; border: 1px solid #ebdccb; border-radius: 4px; cursor: pointer; font-weight: 600;">
                            ♡ FAVORITO
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

// =====================================================================
// 4. CERRAR VISTA DETALLADA
// =====================================================================
function closeResourceDetail(resourceId) {
    const modal = document.getElementById(`modal-${resourceId}`);
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

// =====================================================================
// 5. AGREGAR AL CARRITO
// =====================================================================
function addToCart(resourceId) {
    const resource = recursos.find(r => r.id === resourceId);
    if (!resource) return;
    
    // Simulación de agregar al carrito
    console.log('Producto agregado al carrito:', resource);
    
    // Mostrar notificación
    showNotification(`${resource.title} agregado al carrito`, 'success');
    
    // Actualizar badge del carrito
    updateCartBadge();
    
    // Cerrar modal
    closeResourceDetail(resourceId);
}

// =====================================================================
// 6. AGREGAR A LISTA DE DESEOS
// =====================================================================
function addToWishlist(resourceId) {
    const resource = recursos.find(r => r.id === resourceId);
    if (!resource) return;
    
    console.log('Producto agregado a favoritos:', resource);
    showNotification(`${resource.title} agregado a favoritos`, 'info');
}

// =====================================================================
// 7. ACTUALIZAR BADGE DEL CARRITO
// =====================================================================
function updateCartBadge() {
    const cartButtons = document.querySelectorAll('.cart-button span');
    cartButtons.forEach(badge => {
        const currentCount = parseInt(badge.textContent);
        badge.textContent = currentCount + 1;
    });
}

// =====================================================================
// 8. VALIDAR FORMULARIO DE CONTACTO
// =====================================================================
function validateContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const nameInput = form.querySelector('input[type="text"]');
    const emailInput = form.querySelector('input[type="email"]');
    const messageInput = form.querySelector('textarea');
    
    // Validaciones
    const errors = [];
    
    // Validar nombre
    const namePattern = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;

if (!nameInput.value.trim()) {
    errors.push('El nombre es requerido');
}
else if (nameInput.value.trim().length < 3) {
    errors.push('El nombre debe tener al menos 3 caracteres');
}
else if (!namePattern.test(nameInput.value.trim())) {
    errors.push('El nombre solo puede contener letras y espacios');
}
    
    // Validar email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
        errors.push('El correo electrónico es requerido');
    } else if (!emailPattern.test(emailInput.value)) {
        errors.push('El correo electrónico no es válido');
    }
    
    // Validar mensaje
    if (!messageInput.value.trim()) {
        errors.push('El mensaje es requerido');
    } else if (messageInput.value.trim().length < 10) {
        errors.push('El mensaje debe tener al menos 10 caracteres');
    }
    
    // Si hay errores, mostrarlos
    if (errors.length > 0) {
        showFormErrors(form, errors);
        return false;
    }
    
    // Si todo es válido, procesar el formulario
    processContactForm(form, {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        message: messageInput.value.trim()
    });
    
    return false;
}

// =====================================================================
// 9. MOSTRAR ERRORES DEL FORMULARIO
// =====================================================================
function showFormErrors(form, errors) {
    // Limpiar errores anteriores
    const existingErrors = form.querySelectorAll('.form-error');
    existingErrors.forEach(el => el.remove());
    
    // Crear contenedor de errores
    const errorContainer = document.createElement('div');
    errorContainer.className = 'form-error';
    errorContainer.style.cssText = `
        background: #fee;
        border: 1px solid #fcc;
        border-radius: 4px;
        padding: 1rem;
        margin-bottom: 1rem;
        color: #c33;
    `;
    
    errorContainer.innerHTML = '<strong>Por favor, corrige los siguientes errores:</strong><ul style="margin-top: 0.5rem; margin-left: 1.5rem;">' +
        errors.map(error => `<li>${error}</li>`).join('') +
        '</ul>';
    
    form.insertBefore(errorContainer, form.firstChild);
    
    // Desaparecer automáticamente después de 5 segundos
    setTimeout(() => {
        errorContainer.remove();
    }, 5000);
}

// =====================================================================
// 10. PROCESAR FORMULARIO DE CONTACTO
// =====================================================================
function processContactForm(form, data) {
    console.log('Formulario enviado:', data);
    
    // Simular envío
    showNotification('Mensaje enviado correctamente. Nos pondremos en contacto pronto.', 'success');
    
    // Limpiar formulario
    form.reset();
    
    // En una aplicación real, aquí se enviaría a un servidor
    // fetch('/api/contact', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(data)
    // })
}

// =====================================================================
// 11. MOSTRAR NOTIFICACIONES
// =====================================================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        padding: 1rem 1.5rem;
        border-radius: 4px;
        background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1'};
        color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460'};
        border: 1px solid ${type === 'success' ? '#c3e6cb' : type === 'error' ? '#f5c6cb' : '#bee5eb'};
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        animation: slideIn 0.3s ease-out;
        z-index: 9999;
        max-width: 400px;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Remover después de 4 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// =====================================================================
// 12. INICIALIZACIÓN AL CARGAR LA PÁGINA
// =====================================================================
document.addEventListener('DOMContentLoaded', () => {
    // Conectar filtros en recursos.html
    const checkboxes = document.querySelectorAll('input[data-filter]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', filterResourcesByCategory);
    });
    
    // Conectar formulario de contacto
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', validateContactForm);
    }
    
    // Agregar estilos globales para animaciones
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideIn {
            from { 
                transform: translateX(400px);
                opacity: 0;
            }
            to { 
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from { 
                transform: translateX(0);
                opacity: 1;
            }
            to { 
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        .resource-detail-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 9998;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
        }
        
        .modal-content {
            position: relative;
            background: white;
            border-radius: 1rem;
            max-width: 900px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            animation: slideIn 0.3s ease-out;
        }
        
        .modal-close {
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #999;
            z-index: 10000;
            transition: color 0.2s;
        }
        
        .modal-close:hover {
            color: #333;
        }
        
        .modal-body {
            padding: 2rem;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
        }
        
        @media (max-width: 768px) {
            .modal-body {
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }
            
            .modal-content {
                width: 95%;
            }
        }
    `;
    document.head.appendChild(style);
});
// ======================================================
// CARGAR DETALLE DE PRODUCTO
// ======================================================

function loadProductDetail() {

    const titleElement = document.getElementById("detail-title");

    if (!titleElement) return;

    const params = new URLSearchParams(window.location.search);

    const productId = parseInt(params.get("id"));

    const product = recursos.find(
        recurso => recurso.id === productId
    );

    if (!product) {

        document.querySelector(".product-detail-view").innerHTML = `
            <h2>Producto no encontrado</h2>
        `;

        return;
    }

    document.getElementById("detail-title").textContent =
        product.title;

    document.getElementById("detail-price").textContent =
        `$ ${product.price.toLocaleString("es-CO")}`;

    document.getElementById("detail-image").src =
        product.image;

    document.getElementById("detail-image").alt =
        product.title;

    document.getElementById("detail-description").textContent =
        product.description;

    document.getElementById("detail-full-info").innerHTML = `
        <ul class="detail-list">
            <li><strong>Categoría:</strong> ${product.category}</li>
            <li><strong>Presentación:</strong> ${product.size}</li>
            <li><strong>Detalles:</strong> ${product.details}</li>
        </ul>
    `;
    const addCartBtn = document.getElementById("add-cart-btn");

if (addCartBtn) {
    addCartBtn.onclick = () => addToCart(product.id);
}
}

document.addEventListener("DOMContentLoaded", loadProductDetail);