// auth.js - Manejo de autenticación con mensajes de confirmación
document.addEventListener('DOMContentLoaded', function() {
    // Mostrar mensaje de éxito si viene del registro
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('registered') === 'true') {
        const successMessage = document.getElementById('successMessage');
        if (successMessage) {
            successMessage.style.display = 'block';
        }
    }

    // Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            if (email && password) {
                // Simular autenticación exitosa
                showMessage('Inicio de sesion exitoso! Bienvenido al sistema Lakers.', 'success');
                
                // Limpiar formulario
                loginForm.reset();
                
                // Mostrar mensaje adicional
                setTimeout(() => {
                    showMessage('Sesion iniciada correctamente', 'success');
                }, 2000);
            } else {
                showMessage('Por favor, completa todos los campos', 'error');
            }
        });
    }

    // Register Form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            // Validaciones
            if (password !== confirmPassword) {
                showMessage('Las contraseñas no coinciden', 'error');
                return;
            }

            if (password.length < 6) {
                showMessage('La contraseña debe tener al menos 6 caracteres', 'error');
                return;
            }

            if (name && email && password) {
                showMessage('Registro exitoso! Redirigiendo al login...', 'success');
                
                // Simular guardado de datos
                const userData = {
                    name: name,
                    email: email,
                    password: password,
                    registeredAt: new Date().toISOString()
                };
                
                // Guardar en localStorage
                localStorage.setItem('currentUser', JSON.stringify(userData));
                
                // Redirigir al login después de 2 segundos
                setTimeout(() => {
                    window.location.href = 'index.html?registered=true';
                }, 2000);
            } else {
                showMessage('Por favor, completa todos los campos', 'error');
            }
        });
    }
});

// Función para mostrar mensajes flotantes
function showMessage(message, type) {
    // Remover mensajes existentes
    const existingMessage = document.querySelector('.message-container');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Crear contenedor de mensaje
    const messageContainer = document.createElement('div');
    messageContainer.className = 'message-container ' + type + '-message';
    messageContainer.textContent = message;
    
    document.body.appendChild(messageContainer);

    // Remover mensaje después de 5 segundos
    setTimeout(() => {
        if (messageContainer.parentNode) {
            messageContainer.remove();
        }
    }, 5000);
}