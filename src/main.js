
// NAV BAR

const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const spans = hamburger.querySelectorAll('span');

  function toggleMobileNav() {
    mobileNav.classList.toggle('hidden');
    mobileOverlay.classList.toggle('hidden');

    // Animate Hamburger to X
    spans[0].classList.toggle('rotate-45');
    spans[0].classList.toggle('translate-y-2');
    spans[1].classList.toggle('opacity-0');
    spans[2].classList.toggle('-rotate-45');
    spans[2].classList.toggle('-translate-y-2');
  }

  // Hamburger click
  hamburger.addEventListener('click', toggleMobileNav);

  // Click overlay to close
  mobileOverlay.addEventListener('click', toggleMobileNav);

  // Smooth scroll and close menu on link click
  document.querySelectorAll('#mobile-nav a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      target.scrollIntoView({ behavior: 'smooth' });
      toggleMobileNav();
    });
  });


//   SLIDE 

  const wrapper = document.getElementById('feedback-wrapper');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const totalCards = wrapper.children.length;
  let index = 0;

  function updateCarousel() {
    wrapper.style.transform = `translateX(-${index * 100}%)`;
  }

  // Right button → next card
  nextBtn.addEventListener('click', () => {
    if(index < totalCards - 1) {
      index++;
      updateCarousel();
    }
  });

  // Left button → previous card
  prevBtn.addEventListener('click', () => {
    if(index > 0) {
      index--;
      updateCarousel();
    }
  });




  