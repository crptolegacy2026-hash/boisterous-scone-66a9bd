// 1. Inicializar el carrito vacío o recuperar si ya había algo guardado
let cart = JSON.parse(localStorage.getItem('cryptoLegacyCart')) || [];

// 2. Ejecutar funciones básicas cuando cargue la página
document.addEventListener('DOMContentLoaded', () => {
    updateCartIcon();
});

// 3. Función para añadir productos al carrito
function addToCart(productName) {
    // Buscar si el producto ya está en el carrito
    const existingProduct = cart.find(item => item.name === productName);

    if (existingProduct) {
        // Si ya existe, aumentamos la cantidad
        existingProduct.quantity += 1;
    } else {
        // Si es nuevo, lo agregamos con cantidad 1
        cart.push({
            name: productName,
            price: 85.00, // Precio fijo basado en tu catálogo
            quantity: 1
        });
    }

    // Guardar en el navegador para que no se borre al recargar
    localStorage.setItem('cryptoLegacyCart', JSON.stringify(cart));
    
    // Actualizar el número en el menú
    updateCartIcon();

    // Alerta visual elegante para el usuario en inglés
    alert(`${productName} has been added to your cart!`);
}

// 4. Función para actualizar el contador del menú
function updateCartIcon() {
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        // Sumar el total de productos en el carrito
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartIcon.textContent = `Cart (${totalItems})`;
    }
}