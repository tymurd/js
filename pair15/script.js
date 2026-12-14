let form = document.querySelector('#register-form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let password = document.querySelector('#password');
let confirmPassword = document.querySelector('#confirm-password');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

function showError(input, errorId, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorId).textContent = message;
    return false;
}

function showSuccess(input, errorId) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorId).textContent = '';
    return true;
}

function validateUsername() {
    if (username.value.trim().length < 2) {
        return showError(username, '#username-error', 'Please enter at least 2 characters');
    }
    return showSuccess(username, '#username-error');
}

function validateEmail() {
    // The email input is type="text", so checkValidity() would always pass; check the format ourselves
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
        return showError(email, '#email-error', 'Please enter a valid email');
    }
    return showSuccess(email, '#email-error');
}

function validatePassword() {
    if (password.value.length < 8) {
        return showError(password, '#password-error', 'Please enter at least 8 characters');
    }
    return showSuccess(password, '#password-error');
}

function validateConfirmPassword() {
    if (confirmPassword.value === '' || confirmPassword.value !== password.value) {
        return showError(confirmPassword, '#confirm-error', 'Passwords must match');
    }
    return showSuccess(confirmPassword, '#confirm-error');
}

function validateTerms() {
    if (!terms.checked) {
        return showError(terms, '#terms-error', 'Accept terms to proceed');
    }
    return showSuccess(terms, '#terms-error');
}

form.addEventListener('submit', function(event) {
    event.preventDefault();
    result.textContent = '';

    let nameOK = validateUsername();
    let emailOK = validateEmail();
    let passwordOK = validatePassword();
    let confirmOK = validateConfirmPassword();
    let termsOK = validateTerms();

    if (nameOK && emailOK && passwordOK && confirmOK && termsOK) {
        result.textContent = `Вітаємо, ${username.value.trim()}!`;
    } else {
        form.querySelector('.invalid').focus();
    }
});

username.addEventListener('input', function() {
    result.textContent = '';
    validateUsername();
});

email.addEventListener('input', function() {
    result.textContent = '';
    validateEmail();
});

password.addEventListener('input', function() {
    result.textContent = '';
    validatePassword();
    // Re-check the confirmation whenever it has been filled, so it updates both ways
    if (confirmPassword.value !== '') {
        validateConfirmPassword();
    }
    updateStrength();
});

confirmPassword.addEventListener('input', function() {
    result.textContent = '';
    validateConfirmPassword();
});

terms.addEventListener('change', function() {
    result.textContent = '';
    validateTerms();
});

let toggleButton = document.querySelector('#toggle-button');
toggleButton.addEventListener('click', function() {
    if (password.type === 'password') {
        password.type = 'text';
    } else {
        password.type = 'password';
    }
});

let strengthBar = document.querySelector('#strength-bar');
let strengthText = document.querySelector('#strength-text');

function updateStrength() {
    let value = password.value;
    let hasDigit = /\d/.test(value);

    if (value.length === 0) {
        strengthBar.style.width = '0%';
        strengthText.textContent = 'Password strength';
    } else if (value.length >= 12 && hasDigit) {
        strengthBar.style.width = '100%';
        strengthBar.style.backgroundColor = '#8afb71';
        strengthText.textContent = 'Password is strong';
    } else if (value.length >= 8 && hasDigit) {
        strengthBar.style.width = '66%';
        strengthBar.style.backgroundColor = '#fbf071';
        strengthText.textContent = 'Password is acceptable';
    } else {
        strengthBar.style.width = '33%';
        strengthBar.style.backgroundColor = '#fb7185';
        strengthText.textContent = 'Password is weak';
    }
}
