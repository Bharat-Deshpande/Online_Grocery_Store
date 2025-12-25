const products = [
    { id: 1, name: 'Fresh Apples', price: 120, image: 'https://via.placeholder.com/250x200/FF6B6B/FFFFFF?text=Apples' },
    { id: 2, name: 'Bananas', price: 60, image: 'https://via.placeholder.com/250x200/4ECDC4/FFFFFF?text=Bananas' },
    { id: 3, name: 'Fresh Milk', price: 55, image: 'https://via.placeholder.com/250x200/95E1D3/FFFFFF?text=Milk' },
    { id: 4, name: 'Bread', price: 40, image: 'https://via.placeholder.com/250x200/F38181/FFFFFF?text=Bread' },
    { id: 5, name: 'Eggs (12 pcs)', price: 80, image: 'https://via.placeholder.com/250x200/AA96DA/FFFFFF?text=Eggs' },
    { id: 6, name: 'Rice (1 kg)', price: 70, image: 'https://via.placeholder.com/250x200/FCBAD3/FFFFFF?text=Rice' },
    { id: 7, name: 'Tomatoes', price: 45, image: 'https://via.placeholder.com/250x200/A8D8EA/FFFFFF?text=Tomatoes' },
    { id: 8, name: 'Potatoes (1 kg)', price: 35, image: 'https://via.placeholder.com/250x200/FFD93D/FFFFFF?text=Potatoes' },
    { id: 9, name: 'Onions (1 kg)', price: 40, image: 'https://via.placeholder.com/250x200/6BCB77/FFFFFF?text=Onions' },
    { id: 10, name: 'Chicken (1 kg)', price: 250, image: 'https://via.placeholder.com/250x200/4D96FF/FFFFFF?text=Chicken' },
    { id: 11, name: 'Yogurt', price: 50, image: 'https://via.placeholder.com/250x200/FFB6D9/FFFFFF?text=Yogurt' },
    { id: 12, name: 'Cheese', price: 150, image: 'https://via.placeholder.com/250x200/D3AB9E/FFFFFF?text=Cheese' }
];

window.onload = function() {
    const loggedInCustomer = sessionStorage.getItem('loggedInCustomer');
    
    if (!loggedInCustomer) {
        window.location.href = 'login.html';
        return;
    }
    
    const customer = JSON.parse(loggedInCustomer);
    document.getElementById('customerName').textContent = customer.customerName;
    
    loadProducts();
    updateCartCount();
};

function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">₹${product.price}</div>
                <button class="btn-add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    const loggedInCustomer = JSON.parse(sessionStorage.getItem('loggedInCustomer'));
    const cartKey = `cart_${loggedInCustomer.customerId}`;
    const cart = JSON.parse(localStorage.getItem(cartKey) || '[]');
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    localStorage.setItem(cartKey, JSON.stringify(cart));
    updateCartCount();
    
    alert(`${product.name} added to cart!`);
}

function updateCartCount() {
    const loggedInCustomer = JSON.parse(sessionStorage.getItem('loggedInCustomer'));
    if (!loggedInCustomer) return;
    
    const cartKey = `cart_${loggedInCustomer.customerId}`;
    const cart = JSON.parse(localStorage.getItem(cartKey) || '[]');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        sessionStorage.removeItem('loggedInCustomer');
        window.location.href = 'login.html';
    }
}
