document.addEventListener("DOMContentLoaded", () => {
  // Handle all elements with scroll-animate class
  const els = document.querySelectorAll('.scroll-animate');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      } else {
        entry.target.classList.remove('in-view');
      }
    });
  }, { threshold: 0.2 });

  els.forEach(el => observer.observe(el));

  // Handle policy and terms cards
  const policyCards = document.querySelectorAll('.policy-card, .terms-card');
  
  const cardObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      } else {
        entry.target.style.opacity = '0';
        entry.target.style.transform = 'translateY(40px)';
      }
    });
  }, { threshold: 0.2 });

  policyCards.forEach(card => cardObserver.observe(card));
});
