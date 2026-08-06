/* ==========================================================================
   Studio Ana Clara - Interactive JavaScript logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const servicesModal = document.getElementById('servicesModal');
  const mapModal = document.getElementById('mapModal');
  const lightboxModal = document.getElementById('lightboxModal');

  const openServicesBtn = document.getElementById('openServicesBtn');
  const openMapBtn = document.getElementById('openMapBtn');

  const closeServicesBtn = document.getElementById('closeServicesBtn');
  const closeMapBtn = document.getElementById('closeMapBtn');
  const closeLightboxBtn = document.getElementById('closeLightboxBtn');

  const portfolioCards = document.querySelectorAll('.portfolio-card');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCategory = document.getElementById('lightboxCategory');
  const lightboxCta = document.getElementById('lightboxCta');

  // Helper Functions
  const openModal = (modal) => {
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeModal = (modal) => {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  // Event Listeners for Services Modal
  if (openServicesBtn) {
    openServicesBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(servicesModal);
    });
  }

  if (closeServicesBtn) {
    closeServicesBtn.addEventListener('click', () => closeModal(servicesModal));
  }

  // Event Listeners for Map Modal
  if (openMapBtn) {
    openMapBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(mapModal);
    });
  }

  if (closeMapBtn) {
    closeMapBtn.addEventListener('click', () => closeModal(mapModal));
  }

  // Event Listeners for Portfolio Lightbox
  portfolioCards.forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      const label = card.querySelector('.card-label');
      const tag = card.querySelector('.card-tag');
      
      if (img && label && tag) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || label.innerText;
        lightboxTitle.innerText = label.innerText;
        lightboxCategory.innerText = tag.innerText;
        
        // Custom WhatsApp text for specific procedure
        const presetText = encodeURIComponent(`Olá Ana Clara! Vi o resultado de "${label.innerText}" no seu site e gostaria de agendar uma avaliação!`);
        lightboxCta.href = `https://wa.me/5521999999999?text=${presetText}`;
        
        openModal(lightboxModal);
      }
    });
  });

  if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener('click', () => closeModal(lightboxModal));
  }

  // Close modals when clicking overlay background
  [servicesModal, mapModal, lightboxModal].forEach((modal) => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closeModal(modal);
        }
      });
    }
  });

  // ESC Key listener to close modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(servicesModal);
      closeModal(mapModal);
      closeModal(lightboxModal);
    }
  });
});
