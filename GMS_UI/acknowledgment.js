window.onload = function() {
    const registeredCustomer = sessionStorage.getItem('registeredCustomer');
    
    if (registeredCustomer) {
        const customer = JSON.parse(registeredCustomer);
        document.getElementById('customerId').textContent = customer.customerId;
        document.getElementById('customerName').textContent = customer.customerName;
        document.getElementById('email').textContent = customer.email;
        
        sessionStorage.removeItem('registeredCustomer');
    } else {
        window.location.href = 'registration.html';
    }
};

function goToLogin() {
    window.location.href = 'login.html';
}
