/* ============================================
   MULTI RENTAL S.A de C.V — JavaScript
   ============================================ */

// ============================================
// CONFIGURACIÓN EMAILJS — Pon tus datos aquí
// ============================================
var EMAILJS_PUBLIC_KEY  = 't_19gArAROZ8IkRHw';
var EMAILJS_SERVICE_ID  = 'service_rn7inek';
var EMAILJS_TEMPLATE_ID = 'template_1e78l2q';
var EMAIL_DESTINO       = 'rodan.ramostiz10@gmail.com';

// Inicializar EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

// Inicializar iconos
lucide.createIcons();


// ============================================
// NAVEGACIÓN — Efecto scroll
// ============================================
var navbar = document.getElementById('navbar');
window.addEventListener('scroll', function () {
  if (window.scrollY > 80) {
    navbar.classList.add('nav-scrolled');
  } else {
    navbar.classList.remove('nav-scrolled');
  }
});


// ============================================
// MENÚ MÓVIL
// ============================================
var menuBtn = document.getElementById('menuBtn');
var closeMenuBtn = document.getElementById('closeMenu');
var mobileMenu = document.getElementById('mobileMenu');
var menuOverlay = document.getElementById('menuOverlay');
var mobileLinks = document.querySelectorAll('.mobile-link');

function openMenu() {
  mobileMenu.classList.add('open');
  menuOverlay.classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  mobileMenu.classList.remove('open');
  menuOverlay.classList.remove('visible');
  document.body.style.overflow = '';
}

menuBtn.addEventListener('click', openMenu);
closeMenuBtn.addEventListener('click', closeMenu);
menuOverlay.addEventListener('click', closeMenu);

for (var i = 0; i < mobileLinks.length; i++) {
  mobileLinks[i].addEventListener('click', closeMenu);
}


// ============================================
// ANIMACIONES AL SCROLL
// ============================================
var scrollObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      var delay = entry.target.dataset.delay || 0;
      setTimeout(function () {
        entry.target.classList.remove('hidden-anim');
        entry.target.classList.add('animate-fade-up');
      }, delay);
      scrollObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

var animElements = document.querySelectorAll('.hidden-anim');
for (var j = 0; j < animElements.length; j++) {
  animElements[j].dataset.delay = j * 80;
  scrollObserver.observe(animElements[j]);
}


// ============================================
// CONTADOR DE ESTADÍSTICAS
// ============================================
var statObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      var el = entry.target;
      var target = parseInt(el.dataset.count);
      var current = 0;
      var increment = target / 60;
      var timer = setInterval(function () {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = Math.floor(current) + '+';
      }, 25);
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

var statElements = document.querySelectorAll('[data-count]');
for (var k = 0; k < statElements.length; k++) {
  statObserver.observe(statElements[k]);
}


// ============================================
// TOAST
// ============================================
function showToast(type, title, message) {
  var toast = document.getElementById('toast');
  var icon = document.getElementById('toastIcon');
  document.getElementById('toastTitle').textContent = title;
  document.getElementById('toastMsg').textContent = message;

  if (type === 'success') {
    icon.className = 'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-green-100';
    icon.innerHTML = '<svg class="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>';
  } else if (type === 'error') {
    icon.className = 'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-red-100';
    icon.innerHTML = '<svg class="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>';
  }

  toast.classList.add('show');
  setTimeout(hideToast, 5000);
}

function hideToast() {
  document.getElementById('toast').classList.remove('show');
}


// ============================================
// FORMULARIO — ENVÍA CORREO DIRECTAMENTE CON EMAILJS
// ============================================
var contactForm = document.getElementById('contactForm');
var submitBtn = document.getElementById('submitBtn');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // Obtener valores
  var name    = this.name.value.trim();
  var email   = this.email.value.trim();
  var phone   = this.phone.value.trim();
  var product = this.product.value;
  var subject = this.subject.value.trim();
  var message = this.message.value.trim();

  // Validar campos obligatorios
  if (!name || !email || !subject || !message) {
    showToast('error', 'Campos incompletos', 'Por favor completa todos los campos obligatorios.');
    return;
  }

  // Validar formato de email
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showToast('error', 'Correo inválido', 'Por favor ingresa un correo electrónico válido.');
    return;
  }

  // Bloquear botón y mostrar cargando
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg> Enviando correo...';

  // Enviar correo con EmailJS
  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    to_email: EMAIL_DESTINO,
    from_name: name,
    from_email: email,
    phone: phone || 'No proporcionado',
    product: product || 'No especificado',
    subject: subject,
    message: message
  }).then(function () {
    // Éxito
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> Enviar Correo';
    lucide.createIcons();
    showToast('success', '¡Correo enviado!', 'Tu mensaje fue recibido correctamente. Te responderemos pronto.');
    contactForm.reset();

  }).catch(function (error) {
    // Error
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> Enviar Correo';
    lucide.createIcons();
    showToast('error', 'Error al enviar', 'Hubo un problema. Intenta de nuevo o llámanos al 2261-2765.');
    console.error('EmailJS error:', error);
  });
});


// ============================================
// LINK ACTIVO EN NAVEGACIÓN
// ============================================
var sections = document.querySelectorAll('section[id]');
var navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', function () {
  var current = '';
  for (var s = 0; s < sections.length; s++) {
    if (window.scrollY >= sections[s].offsetTop - 120) {
      current = sections[s].getAttribute('id');
    }
  }
  for (var n = 0; n < navLinks.length; n++) {
    navLinks[n].classList.remove('!text-white', 'font-semibold', '!text-blue-600');
    if (navLinks[n].getAttribute('href') === '#' + current) {
      navLinks[n].classList.add('font-semibold');
      if (!navbar.classList.contains('nav-scrolled')) {
        navLinks[n].classList.add('!text-white');
      } else {
        navLinks[n].classList.add('!text-blue-600');
      }
    }
  }
});