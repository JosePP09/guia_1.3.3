// funciones.js - Validación de formularios para "Lo quieres, te lo vendo"

// Función para validar el formulario de contacto
function validarFormulario(event) {
    event.preventDefault();
    
    // Obtener valores de los campos
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    
    // Reiniciar mensajes de error
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
    });
    
    let esValido = true;
    let camposVacios = [];
    
    // Validar campo nombre
    if (nombre === '') {
        document.getElementById('errorNombre').textContent = 'El nombre es obligatorio';
        camposVacios.push('Nombre');
        esValido = false;
    }
    
    // Validar campo email
    if (email === '') {
        document.getElementById('errorEmail').textContent = 'El email es obligatorio';
        camposVacios.push('Email');
        esValido = false;
    } else if (!validarEmail(email)) {
        document.getElementById('errorEmail').textContent = 'El formato del email no es válido';
        esValido = false;
    }
    
    // Validar campo teléfono (opcional pero si está presente debe ser válido)
    if (telefono !== '' && !validarTelefono(telefono)) {
        document.getElementById('errorTelefono').textContent = 'El formato del teléfono no es válido';
        esValido = false;
    }
    
    // Validar campo mensaje
    if (mensaje === '') {
        document.getElementById('errorMensaje').textContent = 'El mensaje es obligatorio';
        camposVacios.push('Mensaje');
        esValido = false;
    }
    
    // Mostrar mensaje de error o éxito
    if (!esValido) {
        if (camposVacios.length > 0) {
            alert('Por favor complete los siguientes campos: ' + camposVacios.join(', '));
        }
        return false;
    } else {
        alert('Formulario enviado con éxito. Nos pondremos en contacto pronto.');
        document.getElementById('formContacto').reset();
        return true;
    }
}

// Función para validar formato de email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Función para validar formato de teléfono
function validarTelefono(telefono) {
    const regex = /^[0-9+\s()-]{9,15}$/;
    return regex.test(telefono);
}

// Asignar event listener cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    const contactoForm = document.getElementById('formContacto');
    if (contactoForm) {
        contactoForm.addEventListener('submit', validarFormulario);
    }
    
    // Otras inicializaciones si son necesarias
});