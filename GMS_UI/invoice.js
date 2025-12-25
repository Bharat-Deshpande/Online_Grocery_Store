window.onload = function() {
    const loggedInCustomer = sessionStorage.getItem('loggedInCustomer');
    
    if (!loggedInCustomer) {
        window.location.href = 'login.html';
        return;
    }
    
    const currentOrder = sessionStorage.getItem('currentOrder');
    
    if (!currentOrder) {
        alert('No order found. Redirecting to home page.');
        window.location.href = 'home.html';
        return;
    }
    
    try {
        const order = JSON.parse(currentOrder);
        
        document.getElementById('orderId').textContent = order.orderId;
        document.getElementById('customerId').textContent = order.customerId;
        document.getElementById('customerName').textContent = order.customerName;
        document.getElementById('orderDate').textContent = new Date(order.orderDate).toLocaleString();
        
        const invoiceItemsBody = document.getElementById('invoiceItems');
        
        order.items.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>₹${item.price}</td>
                <td>₹${item.price * item.quantity}</td>
            `;
            invoiceItemsBody.appendChild(row);
        });
        
        document.getElementById('totalAmount').textContent = `₹${order.totalAmount}`;
        
        sessionStorage.removeItem('currentOrder');
    } catch (error) {
        console.error('Error loading invoice:', error);
        alert('Error displaying invoice. Redirecting to home page.');
        window.location.href = 'home.html';
    }
};

function goToHome() {
    window.location.href = 'home.html';
}
