// =========================================================================
// 1. ESTADO DE LA APLICACIÓN (Array en memoria)
// =========================================================================
let cart = [];

// =========================================================================
// 2. SELECTORES DEL DOM
// =========================================================================
const cartSidebar = document.getElementById('cart-sidebar');
const openCartBtn = document.getElementById('open-cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartBadge = document.getElementById('cart-badge');
const cartTotal = document.getElementById('cart-total');
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

// =========================================================================
// FUNCIONALIDAD 1: APERTURA Y CIERRE DEL MENÚ LATERAL
// =========================================================================
openCartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('open');
});

closeCartBtn.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
});

// =========================================================================
// FUNCIONALIDAD 2: BOTÓN "AGREGAR AL CARRITO" EN CADA PRODUCTO
// =========================================================================
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Buscamos el contenedor padre (.products__items) para leer sus datos personalizados
        const productCard = e.target.closest('.products__items');
        
        const id = productCard.getAttribute('data-id');
        const name = productCard.getAttribute('data-name');
        const price = parseFloat(productCard.getAttribute('data-price'));

        addProductToCart(id, name, price);
    });
});

function addProductToCart(id, name, price) {
    // Verificamos si el accesorio ya está en el carrito
    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {
        // Si existe, incrementamos su cantidad
        existingProduct.quantity += 1;
    } else {
        // Si es nuevo, lo empujamos al array con cantidad inicial 1
        cart.push({ id, name, price, quantity: 1 });
    }

    // Redibujamos los elementos con métodos nativos del DOM
    updateCartDOM();
}

// =========================================================================
// FUNCIONALIDAD 3: BADGE E INTERFAZ DINÁMICA UTILIZANDO MÉTODOS DEL DOM
// =========================================================================
function updateCartDOM() {
    // Limpieza estricta del contenedor removiendo sus nodos hijos
    while (cartItemsContainer.firstChild) {
        cartItemsContainer.removeChild(cartItemsContainer.firstChild);
    }
    
    let totalItemsCount = 0;
    let totalPriceSum = 0;

    // Construcción del árbol de nodos dinámicos para los elementos agregados
    cart.forEach(item => {
        totalItemsCount += item.quantity;
        totalPriceSum += item.price * item.quantity;

        // 1. Nodo contenedor principal del artículo (.cart-item)
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');

        // 2. Nodo para el bloque de textos informativo
        const textContainer = document.createElement('div');
        
        const titleElement = document.createElement('h4');
        titleElement.textContent = item.name;
        
        const detailElement = document.createElement('small');
        detailElement.textContent = `${item.quantity} x $${item.price.toFixed(2)}`;
        
        textContainer.appendChild(titleElement);
        textContainer.appendChild(detailElement);

        // 3. Nodo para el subtotal monetario de este producto
        const priceElement = document.createElement('span');
        priceElement.textContent = `$${(item.price * item.quantity).toFixed(2)}`;

        // 4. Acoplamos los hijos al contenedor de la fila
        itemElement.appendChild(textContainer);
        itemElement.appendChild(priceElement);
        
        // 5. Insertamos la fila terminada en el contenedor del carrito
        cartItemsContainer.appendChild(itemElement);
    });

    // Actualizamos el número flotante sobre el ícono del carrito (Funcionalidad 3)
    cartBadge.textContent = totalItemsCount;

    // Actualizamos el precio de la sumatoria total en el pie del menú lateral
    cartTotal.textContent = totalPriceSum.toFixed(2);
}
