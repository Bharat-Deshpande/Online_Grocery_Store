let originalData = {};

window.onload = function() {
    const loggedInCustomer = sessionStorage.getItem('loggedInCustomer');
    
    if (!loggedInCustomer) {
        window.location.href = 'login.html';
        return;
    }
    
    loadProfile();
    updateCartCount();
};

function loadProfile() {
    const loggedInCustomer = JSON.parse(sessionStorage.getItem('loggedInCustomer'));
    if (!loggedInCustomer) {
        window.location.href = 'login.html';
        return;
    }
    
    const registrationTable = JSON.parse(localStorage.getItem('registrationTable') || '[]');
    const customer = registrationTable.find(c => c.customerId === loggedInCustomer.customerId);
    
    if (customer) {
        document.getElementById('customerId').value = customer.customerId;
        document.getElementById('customerName').value = customer.customerName;
        document.getElementById('email').value = customer.email;
        document.getElementById('password').value = customer.password;
        document.getElementById('address').value = customer.address;
        document.getElementById('contactNumber').value = customer.contactNumber;
        
        originalData = { ...customer };
    } else {
        alert('Customer data not found. Please login again.');
        window.location.href = 'login.html';
    }
}

function enableEdit() {
    document.getElementById('customerName').disabled = false;
    document.getElementById('email').disabled = false;
    document.getElementById('password').disabled = false;
    document.getElementById('address').disabled = false;
    document.getElementById('contactNumber').disabled = false;
    
    document.getElementById('updateBtn').style.display = 'none';
    document.getElementById('saveBtn').style.display = 'block';
    document.getElementById('cancelBtn').style.display = 'block';
}

function cancelEdit() {
    document.getElementById('customerName').value = originalData.customerName;
    document.getElementById('email').value = originalData.email;
    document.getElementById('password').value = originalData.password;
    document.getElementById('address').value = originalData.address;
    document.getElementById('contactNumber').value = originalData.contactNumber;
    
    disableEdit();
}

function disableEdit() {
    document.getElementById('customerName').disabled = true;
    document.getElementById('email').disabled = true;
    document.getElementById('password').disabled = true;
    document.getElementById('address').disabled = true;
    document.getElementById('contactNumber').disabled = true;
    
    document.getElementById('updateBtn').style.display = 'block';
    document.getElementById('saveBtn').style.display = 'none';
    document.getElementById('cancelBtn').style.display = 'none';
}

document.getElementById('profileForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const customerName = document.getElementById('customerName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const address = document.getElementById('address').value.trim();
    const contactNumber = document.getElementById('contactNumber').value.trim();
    
    if (!validateCustomerName(customerName)) return;
    if (!validateEmail(email)) return;
    if (!validatePassword(password)) return;
    if (!validateAddress(address)) return;
    if (!validateContactNumber(contactNumber)) return;
    
    const loggedInCustomer = JSON.parse(sessionStorage.getItem('loggedInCustomer'));
    const registrationTable = JSON.parse(localStorage.getItem('registrationTable') || '[]');
    
    const customerIndex = registrationTable.findIndex(c => c.customerId === loggedInCustomer.customerId);
    
    if (customerIndex !== -1) {
        registrationTable[customerIndex].customerName = customerName;
        registrationTable[customerIndex].email = email;
        registrationTable[customerIndex].password = password;
        registrationTable[customerIndex].address = address;
        registrationTable[customerIndex].contactNumber = contactNumber;
        
        localStorage.setItem('registrationTable', JSON.stringify(registrationTable));
        
        loggedInCustomer.customerName = customerName;
        loggedInCustomer.email = email;
        sessionStorage.setItem('loggedInCustomer', JSON.stringify(loggedInCustomer));
        
        originalData = registrationTable[customerIndex];
        
        alert('Profile updated successfully!');
        disableEdit();
    }
});

function validateCustomerName(name) {
    if (!name) {
        alert('Customer Name is required');
        return false;
    }
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
        alert('Customer Name must have alphabets only');
        return false;
    }
    return true;
}

function validateEmail(email) {
    if (!email) {
        alert('Email is required');
        return false;
    }
    if (!email.includes('@')) {
        alert('Email id not valid');
        return false;
    }
    return true;
}

function validatePassword(password) {
    if (!password) {
        alert('Password is required');
        return false;
    }
    if (password.length < 5) {
        alert('Password is not matching the criteria');
        return false;
    }
    const hasUpperCase = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    if (!hasUpperCase || !hasNumber || !hasSpecialChar) {
        alert('Password is not matching the criteria');
        return false;
    }
    return true;
}

function validateAddress(address) {
    if (!address) {
        alert('Address is required');
        return false;
    }
    return true;
}

function validateContactNumber(contactNumber) {
    if (!contactNumber) {
        alert('Contact Number is required');
        return false;
    }
    const contactRegex = /^\d+$/;
    if (!contactRegex.test(contactNumber)) {
        alert('Contact number must not have any alphabets');
        return false;
    }
    if (contactNumber.length !== 10) {
        alert('Contact number must be exactly 10 digits');
        return false;
    }
    return true;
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
