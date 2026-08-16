/* ==========================================================================
   Express-Livraison Inc. - JavaScript Interactions & Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const header = document.getElementById('header');
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const devisModal = document.getElementById('devisModal');
  const closeDevisModalBtn = document.getElementById('closeDevisModal');
  const devisForm = document.getElementById('devisForm');
  const typeForfaitSelect = document.getElementById('typeForfait');
  const openDevisBtns = document.querySelectorAll('.open-devis-modal, #openDevisBtnHeader, #heroCtaDevis');
  const trackingForm = document.getElementById('trackingForm');
  const trackingInput = document.getElementById('trackingInput');
  const toastNotification = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');

  /* --------------------------------------------------------------------------
     1. Header Scrolled Effect
     -------------------------------------------------------------------------- */
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* --------------------------------------------------------------------------
     2. Mobile Navigation Toggle
     -------------------------------------------------------------------------- */
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      mobileToggle.innerHTML = isOpen 
        ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
        : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. Active Link Highlight on Scroll
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id], footer[id]');
  
  function highlightNavLink() {
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavLink);

  /* --------------------------------------------------------------------------
     4. Modal Devis / Reservation Logic
     -------------------------------------------------------------------------- */
  function openModal(planName = null) {
    if (planName && typeForfaitSelect) {
      for (let option of typeForfaitSelect.options) {
        if (option.value.toLowerCase().includes(planName.toLowerCase()) || planName.toLowerCase().includes(option.value.toLowerCase())) {
          option.selected = true;
          break;
        }
      }
    }
    devisModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    devisModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  openDevisBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const plan = btn.getAttribute('data-plan');
      openModal(plan);
    });
  });

  if (closeDevisModalBtn) {
    closeDevisModalBtn.addEventListener('click', closeModal);
  }

  // Close modal when clicking backdrop
  if (devisModal) {
    devisModal.addEventListener('click', (e) => {
      if (e.target === devisModal) {
        closeModal();
      }
    });
  }

  // Handle Devis Form Submit
  if (devisForm) {
    devisForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nom = document.getElementById('nomClient').value;
      const forfait = typeForfaitSelect.value;
      
      closeModal();
      devisForm.reset();

      showToast(`Merci ${nom} ! Votre demande pour l'offre "${forfait}" a été enregistrée. Un coursier vous contactera d'ici 5 minutes.`);
    });
  }

  /* --------------------------------------------------------------------------
     5. Tracking Form Simulation
     -------------------------------------------------------------------------- */
  if (trackingForm) {
    trackingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = trackingInput.value.trim().toUpperCase();

      if (code) {
        const statuses = [
          `Colis ${code} : Coursier Luc en route vers Haute-Ville. Arrivée estimée : 18 min.`,
          `Colis ${code} : Prise en charge effectuée à Sainte-Foy. En transit vers Charlesbourg.`,
          `Colis ${code} : Livré avec succès à 14h25 avec signature.`
        ];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        
        showToast(randomStatus);
        trackingInput.value = '';
      }
    });
  }

  /* --------------------------------------------------------------------------
     6. Toast Notification Helper
     -------------------------------------------------------------------------- */
  let toastTimeout;
  function showToast(message) {
    if (toastNotification && toastMessage) {
      toastMessage.textContent = message;
      toastNotification.classList.add('show');

      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toastNotification.classList.remove('show');
      }, 5000);
    }
  }

  /* --------------------------------------------------------------------------
     7. Intersection Observer for Scroll Animations
     -------------------------------------------------------------------------- */
  const animatedElements = document.querySelectorAll('.step-card, .pricing-card, .testimonial-card');
  
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.35s ease';
  });

  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => observer.observe(el));
});
