// ZHDMI Website Main JS
// Smooth scroll for navigation

document.querySelectorAll('.main-nav a, .cta-buttons a').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    }
  });
});

// Newsletter form (dummy handler)
document.querySelector('.newsletter')?.addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you for subscribing!');
  this.reset();
});

// WhatsApp chat button floating animation
const whatsappBtn = document.querySelector('.whatsapp-chat');
if (whatsappBtn) {
  whatsappBtn.animate([
    { transform: 'translateY(0)' },
    { transform: 'translateY(-8px)' },
    { transform: 'translateY(0)' }
  ], {
    duration: 1800,
    iterations: Infinity
  });
}

// Gentle fade-in for sections
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});
