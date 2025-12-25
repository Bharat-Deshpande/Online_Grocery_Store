document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const customerId = document.getElementById('customerId').value.trim();
    const password = document.getElementById('password').value;
    
    if (!customerId || !password) {
        alert('Please enter both Customer ID and Password');
        return;
    }
    
    try {
        const registrationTable = JSON.parse(localStorage.getItem('registrationTable') || '[]');
        
        if (registrationTable.length === 0) {
            alert('No registered customers found. Please register first.');
            return;
        }
        
        const customerById = registrationTable.find(customer => customer.customerId === customerId);
        const customerByPassword = registrationTable.find(customer => customer.password === password);
        
        if (!customerById && !customerByPassword) {
            alert('ID/password not valid');
            return;
        }
        
        if (!customerById) {
            alert('ID not valid');
            return;
        }
        
        if (customerById.password !== password) {
            alert('Password not valid');
            return;
        }
        
        sessionStorage.setItem('loggedInCustomer', JSON.stringify({
            customerId: customerById.customerId,
            customerName: customerById.customerName,
            email: customerById.email
        }));
        
        window.location.href = 'home.html';
    } catch (error) {
        console.error('Login error:', error);
        alert('An error occurred during login. Please try again.');
    }
});
