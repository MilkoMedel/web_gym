// Expresiones regulares para validación
const REGEX = {
    // Nombre y apellido: solo letras y espacios, sin números ni caracteres especiales
    NAME: /^[a-záéíóúñA-ZÁÉÍÓÚÑ\s]{2,40}$/,
    
    // Email: formato estándar usuario@dominio.com
    EMAIL: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
    
    // Contraseña: mínimo 8 caracteres, al menos una mayúscula, una minúscula y un número
    PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/
};

// Mensajes de error personalizados
const ERROR_MESSAGES = {
    firstname: 'El nombre debe contener solo letras y tener al menos 2 caracteres',
    lastname: 'El apellido debe contener solo letras y tener al menos 2 caracteres',
    email: 'Por favor ingrese un email válido',
    password: 'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial',
    passwordMatch: 'Las contraseñas no coinciden',
    emailExists: 'Este correo ya está registrado'
};

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".form");
    const inputs = form.querySelectorAll(".input");

    const validateField = (input, value) => {
        switch(input.name || input.id) {
            case 'firstname':
            case 'lastname':
                return REGEX.NAME.test(value);
            case 'email':
                return REGEX.EMAIL.test(value);
            case 'password':
                return REGEX.PASSWORD.test(value);
            case 'confirm':
                const passwordInput = form.querySelector('#password');
                return passwordInput && value === passwordInput.value;
            default:
                return true;
        }
    };

    const showError = (input, message) => {
        const parent = input.parentElement;
        const errorDiv = parent.querySelector('.error-message') || document.createElement('div');
        
        if (!parent.querySelector('.error-message')) {
            errorDiv.className = 'error-message';
            parent.appendChild(errorDiv);
        }
        
        errorDiv.textContent = message;
        input.classList.add('input-error');
    };

    const clearError = (input) => {
        const parent = input.parentElement;
        const errorDiv = parent.querySelector('.error-message');
        if (errorDiv) {
            errorDiv.textContent = '';
        }
        input.classList.remove('input-error');
    };

    // Validación en tiempo real
    inputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const value = input.value.trim();
            
            // Prevenir entrada de números y caracteres especiales en nombre y apellido
            if ((input.name === 'firstname' || input.name === 'lastname') && e.inputType === 'insertText') {
                if (!/^[a-záéíóúñA-ZÁÉÍÓÚÑ\s]$/.test(e.data)) {
                    e.preventDefault();
                    input.value = input.value.replace(/[^a-záéíóúñA-ZÁÉÍÓÚÑ\s]/g, '');
                    showError(input, 'Solo se permiten letras y espacios');
                    return;
                }
            }

            // Validación específica para contraseña y confirmación
            if (input.name === 'password') {
                if (!REGEX.PASSWORD.test(value)) {
                    showError(input, ERROR_MESSAGES.password);
                } else {
                    clearError(input);
                    // Revalidar confirmación de contraseña
                    const confirmInput = form.querySelector('#confirm');
                    if (confirmInput && confirmInput.value) {
                        if (confirmInput.value !== value) {
                            showError(confirmInput, ERROR_MESSAGES.passwordMatch);
                        } else {
                            clearError(confirmInput);
                        }
                    }
                }
            } else if (input.name === 'confirm') {
                const passwordInput = form.querySelector('#password');
                if (passwordInput && value !== passwordInput.value) {
                    showError(input, ERROR_MESSAGES.passwordMatch);
                } else {
                    clearError(input);
                }
            } else if (validateField(input, value)) {
                clearError(input);
            }
        });

        input.addEventListener('blur', () => {
            const value = input.value.trim();
            if (!validateField(input, value)) {
                showError(input, ERROR_MESSAGES[input.name || input.id]);
            }
        });
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        let isValid = true;
        const formData = {};

        // Limpiar mensajes de error previos
        inputs.forEach(input => clearError(input));

        // Recolectar y validar datos
        inputs.forEach(input => {
            const value = input.value.trim();
            formData[input.name || input.id] = value;

            if (!value) {
                showError(input, "Este campo es requerido");
                isValid = false;
            } else if (!validateField(input, value)) {
                showError(input, ERROR_MESSAGES[input.name || input.id]);
                isValid = false;
            }
        });

        if (!isValid) return false;

        // Validar coincidencia de contraseñas
        const { password, confirm } = formData;
        if (password !== confirm) {
            showError(form.querySelector('#confirm'), ERROR_MESSAGES.passwordMatch);
            return false;
        }

        // Verificar si el email ya existe
        const users = JSON.parse(localStorage.getItem("users")) || [];
        if (users.some(u => u.email === formData.email)) {
            showError(form.querySelector('#email'), ERROR_MESSAGES.emailExists);
            return false;
        }

        try {
            // Crear nuevo usuario
            const newUser = {
                nombre: formData.firstname,
                apellido: formData.lastname,
                email: formData.email,
                password: formData.password
            };

            // Guardar en localStorage
            users.push(newUser);
            localStorage.setItem("users", JSON.stringify(users));
            
            // Mostrar mensaje de éxito
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.textContent = 'Registro exitoso. Redirigiendo...';
            form.insertBefore(successMessage, form.firstChild);

            // Deshabilitar el formulario
            inputs.forEach(input => input.disabled = true);
            form.querySelector('.submit').disabled = true;

            // Redirigir después de un delay
            setTimeout(() => {
                window.location.href = "index.html";
            }, 2000);

            return false; // Prevenir envío del formulario
        } catch (error) {
            console.error('Error al guardar el usuario:', error);
            const errorMessage = document.createElement('div');
            errorMessage.className = 'error-message';
            errorMessage.textContent = 'Error al registrar usuario. Por favor, intente nuevamente.';
            form.insertBefore(errorMessage, form.firstChild);
            return false;
        }
    });
});
