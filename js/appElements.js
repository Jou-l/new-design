function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// Fade in on scroll
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));

// Filter publications
function filterPub(cat, btn) {
  document.querySelectorAll('.pub-filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.pub-card').forEach(card => {
    card.style.display = (cat === 'all' || card.dataset.cat === cat) ? 'block' : 'none';
  });
}

// Formspree Integration
async function handleForm(e) {
  e.preventDefault();

  const form = e.target;
  const data = new FormData(form);
  const submitBtn = form.querySelector('.btn-submit');
  const originalText = submitBtn.textContent;

  submitBtn.textContent = 'Enviando...';
  submitBtn.disabled = true;

  try {
    const response = await fetch("https://formspree.io/f/mnjrneob", {
      method: "POST",
      body: data,
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      document.getElementById('formSuccess').style.display = 'block';
      form.reset();

      setTimeout(() => {
        const successMsg = document.getElementById('formSuccess');
        if (successMsg) successMsg.style.display = 'none';
      }, 4000);
    } else {
      alert("Hubo un problema al enviar el mensaje. Por favor intenta de nuevo.");
    }
  } catch (error) {
    alert("Error de red al intentar enviar el mensaje. Verifica tu conexión.");
  } finally {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
}

// Sticky nav shrink
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) {
    nav.style.padding = window.scrollY > 60 ? '0.8rem 4rem' : '';
  }
});