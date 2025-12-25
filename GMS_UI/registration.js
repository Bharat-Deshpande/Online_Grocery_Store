document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const customerName = document.getElementById('customerName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const address = document.getElementById('address').value.trim();
    const contactNumber = document.getElementById('contactNumber').value.trim();
    
    if (validateForm(customerName, email, password, address, contactNumber)) {
        if (checkExistingCustomer(email)) {
            alert('Customer already exists with this email. Please login instead.');
            return;
        }
        
        const customerId = generateCustomerId();
        
        const customerData = {
            customerId: customerId,
            customerName: customerName,
            email: email,
            password: password,
            address: address,
            contactNumber: contactNumber
        };
        
        saveToRegistrationTable(customerData);
        
        sessionStorage.setItem('registeredCustomer', JSON.stringify({
            customerId: customerId,
            customerName: customerName,
            email: email
        }));
        
        window.location.href = 'acknowledgment.html';
    }
});

function validateForm(customerName, email, password, address, contactNumber) {
    if (!validateCustomerName(customerName)) return false;
    if (!validateEmail(email)) return false;
    if (!validatePassword(password)) return false;
    if (!validateAddress(address)) return false;
    if (!validateContactNumber(contactNumber)) return false;
    return true;
}

function validateCustomerName(name) {
    if (!name || name === '') {
        alert('Customer Name is required');
        return false;
    }
    
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
        alert('Customer Name must have alphabets only');
        return false;
    }
    
    if (name.length > 50) {
        alert('Customer Name must not exceed 50 characters');
        return false;
    }
    
    return true;
}

function validateEmail(email) {
    if (!email || email === '') {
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
    if (!password || password === '') {
        alert('Password is required');
        return false;
    }
    
    if (password.length > 30) {
        alert('Password must not exceed 30 characters');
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
    if (!address || address === '') {
        alert('Address is required');
        return false;
    }
    
    if (address.length > 100) {
        alert('Address must not exceed 100 characters');
        return false;
    }
    
    return true;
}

function validateContactNumber(contactNumber) {
    if (!contactNumber || contactNumber === '') {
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

function generateCustomerId() {
    return 'CUST' + Math.floor(100000 + Math.random() * 900000);
}

function checkExistingCustomer(email) {
    try {
        const registrationTable = JSON.parse(localStorage.getItem('registrationTable') || '[]');
        return registrationTable.some((c) => c.email === email);
    } catch (error) {
        console.error('Error checking existing customer:', error);
        return false;
    }
}

function saveToRegistrationTable(customerData) {
    try {
        const registrationTable = JSON.parse(localStorage.getItem('registrationTable') || '[]');
        registrationTable.push(customerData);
        localStorage.setItem('registrationTable', JSON.stringify(registrationTable));
    } catch (error) {
        console.error('Error saving to registration table:', error);
        alert('Error saving registration data. Please try again.');
    }
}
