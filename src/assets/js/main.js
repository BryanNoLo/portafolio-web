// NAVBAR RESPONSIVE
document.addEventListener('DOMContentLoaded', function() {
  // Menú hamburguesa
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      mobileMenu.classList.toggle('fade-in');
      
      // Cambiar icono
      const icon = menuBtn.querySelector('i');
      if (icon.classList.contains('bi-list')) {
        icon.classList.remove('bi-list');
        icon.classList.add('bi-x');
      } else {
        icon.classList.remove('bi-x');
        icon.classList.add('bi-list');
      }
    });
  }
  
  // Cerrar menú al hacer clic en un enlace
  const navLinks = document.querySelectorAll('#mobile-menu a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      const icon = menuBtn.querySelector('i');
      icon.classList.remove('bi-x');
      icon.classList.add('bi-list');
    });
  });
  
  // FORMULARIO DE CONTACTO
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Validación básica
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      
      // Limpiar errores anteriores
      document.querySelectorAll('.error-message').forEach(el => el.remove());
      document.querySelectorAll('.border-red-500').forEach(el => {
        el.classList.remove('border-red-500');
      });
      
      let isValid = true;
      
      // Validar nombre
      if (!name) {
        showError('name', 'El nombre es obligatorio');
        isValid = false;
      }
      
      // Validar email
      if (!email) {
        showError('email', 'El email es obligatorio');
        isValid = false;
      } else if (!isValidEmail(email)) {
        showError('email', 'Ingresa un email válido');
        isValid = false;
      }
      
      // Validar mensaje
      if (!message) {
        showError('message', 'El mensaje es obligatorio');
        isValid = false;
      } else if (message.length < 10) {
        showError('message', 'El mensaje debe tener al menos 10 caracteres');
        isValid = false;
      }
      
      // Si es válido, simular envío
      if (isValid) {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;
        
        // Simular envío
        setTimeout(() => {
          alert('✅ Mensaje enviado correctamente. ¡Te contactaré pronto!');
          contactForm.reset();
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }, 1500);
      }
    });
  }
  
  // MODALES PARA PORTAFOLIO
  document.querySelectorAll('[data-modal]').forEach(button => {
    button.addEventListener('click', function() {
      const modalId = this.getAttribute('data-modal');
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.remove('hidden');
      }
    });
  });
  
  // Cerrar modales
  document.querySelectorAll('.modal-close').forEach(button => {
    button.addEventListener('click', function() {
      this.closest('.modal').classList.add('hidden');
    });
  });
  
  // Cerrar modal al hacer clic fuera
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === this) {
        this.classList.add('hidden');
      }
    });
  });
});

// Función para mostrar errores
function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  
  field.classList.add('border-red-500');
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message text-red-500 text-sm mt-1';
  errorDiv.textContent = message;
  
  field.parentNode.appendChild(errorDiv);
}

// Función para validar email
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}