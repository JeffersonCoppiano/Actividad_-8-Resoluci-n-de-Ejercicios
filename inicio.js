let usuarioAutenticado = false;

document.getElementById('form-login').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    // Lógica de autenticación aquí
    if (username && password) {
        usuarioAutenticado = true;
        document.getElementById('siguiente').style.display = 'block';
    } else {
        alert('Debes ingresar tus credenciales');
    }
});

document.getElementById('form-registro').addEventListener('submit', (e) => {
    e.preventDefault();
    const usernameRegistro = document.getElementById('username-registro').value;
    const emailRegistro = document.getElementById('email-registro').value;
    const passwordRegistro = document.getElementById('password-registro').value;
    // Lógica de registro aquí
    if (usernameRegistro && emailRegistro && passwordRegistro) {
        usuarioAutenticado = true;
        document.getElementById('siguiente').style.display = 'block';
    } else {
        alert('Debes ingresar todos los campos');
    }
});

document.getElementById('siguiente').addEventListener('click', () => {
    if (usuarioAutenticado) {
        window.location.href = 'index.html';
    } else {
        alert('Debes iniciar sesión o registrarte');
    }
});

document.getElementById('registrar').addEventListener('click', () => {
    document.querySelector('.login').style.display = 'none';
    document.querySelector('.registro').style.display = 'block';
});

document.getElementById('iniciar-sesion').addEventListener('click', () => {
    document.querySelector('.registro').style.display = 'none';
    document.querySelector('.login').style.display = 'block';
});