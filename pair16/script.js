let form = document.querySelector('#booking-form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let session = document.querySelector('#session');
let code = document.querySelector('#code');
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
    if (username.value.trim().length < 3) {
        return showError(username, '#username-error', "Ім'я має містити щонайменше 3 символи");
    }
    return showSuccess(username, '#username-error');
}

function validateEmail() {
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
        return showError(email, '#email-error', 'Введіть пошту з символом @ і крапкою після нього');
    }
    return showSuccess(email, '#email-error');
}

function validateSession() {
    if (session.value.trim().length < 3) {
        return showError(session, '#session-error', 'Вкажіть тип фотосесії (щонайменше 3 символи)');
    }
    return showSuccess(session, '#session-error');
}

function validateCode() {
    if (code.value.trim() !== 'CM29') {
        return showError(code, '#code-error', 'Невірний код заявки, приклад: CM29');
    }
    return showSuccess(code, '#code-error');
}

function validateTerms() {
    if (!terms.checked) {
        return showError(terms, '#terms-error', 'Погодьтеся з умовами студії, щоб записатися');
    }
    return showSuccess(terms, '#terms-error');
}

form.addEventListener('submit', function(event) {
    event.preventDefault();
    result.textContent = '';

    let nameOK = validateUsername();
    let emailOK = validateEmail();
    let sessionOK = validateSession();
    let codeOK = validateCode();
    let termsOK = validateTerms();

    if (nameOK && emailOK && sessionOK && codeOK && termsOK) {
        result.textContent = `Дякуємо, ${username.value.trim()}! Вас було успішно заскамлено. Тип скаму: ${session.value.trim()} у CameraMan.`;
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

session.addEventListener('input', function() {
    result.textContent = '';
    validateSession();
});

code.addEventListener('input', function() {
    result.textContent = '';
    validateCode();
});

terms.addEventListener('change', function() {
    result.textContent = '';
    validateTerms();
});
