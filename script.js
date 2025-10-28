//  principal scrolls o tambien formulario musemove xdd
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

fadeEls.forEach(el => observer.observe(el));


document.getElementById('exploreBtn')?.addEventListener('click', () => {
  document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
});

function sendContact(e) {
  e.preventDefault();
  const name = document.getElementById('cname').value.trim();
  alert(`Gracias por tu mensaje, ${name || 'visitante'}. ¡Responderé pronto!`);
  e.target.reset();
}

document.addEventListener("mousemove", e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 10;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;
  document.body.style.backgroundPosition = `${50 - x}% ${50 - y}%`;
});
