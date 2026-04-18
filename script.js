  // Loader
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('loader').classList.add('hidden');
    }, 900);
  });

  // Hamburger menu
  function toggleMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
  }
  function closeMenu() {
    document.getElementById('mobileMenu').classList.remove('open');
  }

  // Intersection Observer for fade-in
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));

  // Form submit
  function submitForm() {
    const name = document.getElementById('f-name').value.trim();
    const phone = document.getElementById('f-phone').value.trim();
    const msg = document.getElementById('f-msg').value.trim();
    if (!name || !phone) { alert('Please enter your name and phone number.'); return; }
    const waText = encodeURIComponent(`Hi Jegatheesh! 👋\nName: ${name}\nPhone: ${phone}\nMessage: ${msg || 'Interested in your services'}`);
    window.open(`https://wa.me/919042454014?text=${waText}`, '_blank');
    document.getElementById('form-success').style.display = 'block';
    document.getElementById('f-name').value = '';
    document.getElementById('f-phone').value = '';
    document.getElementById('f-msg').value = '';
  }

  // Sticky nav shadow
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    nav.style.boxShadow = window.scrollY > 50 ? '0 4px 30px rgba(0,0,0,0.4)' : 'none';
  });