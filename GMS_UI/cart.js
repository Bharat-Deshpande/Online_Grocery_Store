window.onload = function() {
    const loggedInCustomer = sessionStorage.getItem('loggedInCustomer');
    
    if (!loggedInCustomer) {
        window.location.href = 'login.html';
        return;
    }
    
    loadCart();
    updateCartCount();
};

function loadCart() {
    const loggedInCustomer = JSON.parse(sessionStorage.getItem('loggedInCustomer'));
    const cartKey = `cart_${loggedInCustomer.customerId}`;
    const cart = JSON.parse(localStorage.getItem(cartKey) || '[]');
    
    const cartItemsDiv = document.getElementById('cartItems');
    const summaryItemsDiv = document.getElementById('summaryItems');
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Add some products to your cart to see them here.</p>
                <a href="home.html" style="display: inline-block; margin-top: 20px; padding: 10px 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; border-radius: 5px;">Continue Shopping</a>
            </div>
        `;
        summaryItemsDiv.innerHTML = '';
        document.getElementById('totalAmount').textContent = '₹0';
        return;
    }
    
    cartItemsDiv.innerHTML = '';
    summaryItemsDiv.innerHTML = '';
    let totalAmount = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalAmount += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="item-image">
            <div class="item-details">
                <div class="item-name">${item.name}</div>
                <div class="item-price">₹${item.price}</div>
                <div class="item-quantity">Quantity: ${item.quantity}</div>
            </div>
            <div style="text-align: right;">
                <div style="font-size: 18px; font-weight: bold; color: #333; margin-bottom: 10px;">₹${itemTotal}</div>
                <button class="btn-delete" onclick="removeFromCart(${item.id})">Delete</button>
            </div>
        `;
        cartItemsDiv.appendChild(cartItem);
        
        const summaryItem = document.createElement('div');
        summaryItem.className = 'summary-item';
        summaryItem.innerHTML = `
            <span>${item.name} (x${item.quantity})</span>
            <span>₹${itemTotal}</span>
        `;
        summaryItemsDiv.appendChild(summaryItem);
    });
    
    document.getElementById('totalAmount').textContent = `₹${totalAmount}`;
}

function removeFromCart(productId) {
    const loggedInCustomer = JSON.parse(sessionStorage.getItem('loggedInCustomer'));
    const cartKey = `cart_${loggedInCustomer.customerId}`;
    let cart = JSON.parse(localStorage.getItem(cartKey) || '[]');
    
    cart = cart.filter(item => item.id !== productId);
    
    localStorage.setItem(cartKey, JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

function checkout() {
    const loggedInCustomer = JSON.parse(sessionStorage.getItem('loggedInCustomer'));
    const cartKey = `cart_${loggedInCustomer.customerId}`;
    const cart = JSON.parse(localStorage.getItem(cartKey) || '[]');
    
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const orderId = 'ORD' + Date.now();
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const order = {
        orderId: orderId,
        customerId: loggedInCustomer.customerId,
        customerName: loggedInCustomer.customerName,
        items: cart,
        totalAmount: totalAmount,
        orderDate: new Date().toISOString()
    };
    
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    sessionStorage.setItem('currentOrder', JSON.stringify(order));
    
    localStorage.setItem(cartKey, JSON.stringify([]));
    
    window.location.href = 'invoice.html';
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
