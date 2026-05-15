/* ── VALIDACIÓN Y ENVÍO DEL FORMULARIO ───────────────────────── */

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const nombre   = document.getElementById('nombre');
  const email    = document.getElementById('email');
  const asunto   = document.getElementById('asunto');
  const mensaje  = document.getElementById('mensaje');
  let valid = true;

  /* Limpiar errores */
  ['nombre','email','asunto','mensaje'].forEach(id => {
    document.getElementById(id).classList.remove('error-input');
    document.getElementById('err' + id.charAt(0).toUpperCase() + id.slice(1))?.classList.remove('show');
  });

  /* Validaciones */
  if (!nombre.value.trim()) {
    nombre.classList.add('error-input');
    document.getElementById('errNombre').classList.add('show');
    valid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
    email.classList.add('error-input');
    document.getElementById('errEmail').classList.add('show');
    valid = false;
  }

  if (!asunto.value.trim()) {
    asunto.classList.add('error-input');
    document.getElementById('errAsunto').classList.add('show');
    valid = false;
  }

  if (!mensaje.value.trim()) {
    mensaje.classList.add('error-input');
    document.getElementById('errMensaje').classList.add('show');
    valid = false;
  }

  if (!valid) return;

  /* Simular envío */
  const btn     = document.getElementById('btnEnviar');
  const spinner = document.getElementById('spinner');
  const btnText = document.getElementById('btnText');
  const btnIcon = document.getElementById('btnIcon');

  btn.classList.add('loading');
  spinner.classList.add('show');
  btnIcon.style.display = 'none';
  btnText.textContent = 'Enviando...';

  setTimeout(() => {
    btn.classList.remove('loading');
    spinner.classList.remove('show');
    btnIcon.style.display = '';
    btnText.textContent = 'Enviar mensaje';

    /* Mostrar mensaje de éxito */
    document.getElementById('successMsg').classList.add('show');
    document.getElementById('contactForm').reset();

    /* Ocultar mensaje después de 5 segundos */
    setTimeout(() => {
      document.getElementById('successMsg').classList.remove('show');
    }, 5000);
  }, 1500);
});

/* ── LIMPIAR ERRORES AL ESCRIBIR ─────────────────────────────── */
['nombre', 'email', 'asunto', 'mensaje'].forEach(id => {
  const el = document.getElementById(id);
  const event = id === 'mensaje' ? 'input' : 'input';
  el.addEventListener(event, () => {
    el.classList.remove('error-input');
    const errId = 'err' + id.charAt(0).toUpperCase() + id.slice(1);
    document.getElementById(errId)?.classList.remove('show');
  });
});

/* ── SUSCRIPCIÓN ─────────────────────────────────────────────── */
document.querySelector('.subscribe-btn').addEventListener('click', () => {
  const input = document.querySelector('.subscribe-input');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (input.value.trim() && emailRegex.test(input.value.trim())) {
    input.value = '';
    input.placeholder = '¡Suscrito! ✓';
    setTimeout(() => { input.placeholder = 'Tu correo'; }, 3000);
  } else {
    input.style.borderColor = '#DC2626';
    setTimeout(() => { input.style.borderColor = ''; }, 2000);
  }
});
