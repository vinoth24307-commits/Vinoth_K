// Smooth scroll for navigation

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener('click', function(e) {

    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));

    target.scrollIntoView({ behavior: 'smooth' });

  });

});

// Contact form submission (client-side)

document.getElementById('contact-form').addEventListener('submit', function(e) {

  e.preventDefault();

  document.getElementById('form-message').textContent = 'Thank you for reaching out!';

  this.reset();

});