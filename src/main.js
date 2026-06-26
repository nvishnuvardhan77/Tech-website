// TECHSPEC - Interactive Logic and Customizer Core

document.addEventListener('DOMContentLoaded', () => {
  initDrawerConfigurator();
  initMobileMenu();
  initSearchOverlay();
  initScrollReveal();
});

// ==========================================
// 1. WORKSTATION CONFIGURATOR (DRAWER)
// ==========================================
function initDrawerConfigurator() {
  const overlay = document.getElementById('drawer-overlay');
  const drawer = document.getElementById('configurator-drawer');
  const closeBtn = document.getElementById('close-drawer');
  const buildButtons = document.querySelectorAll('.btn-build-yours');
  const optionButtons = document.querySelectorAll('.option-btn');
  const totalPriceEl = document.getElementById('total-price');
  const submitBtn = document.getElementById('btn-submit-config');

  // State to track selected options and prices
  const specState = {
    platform: { value: 'laptop', price: 1499 },
    cpu: { value: 'base', price: 0 },
    ram: { value: '32gb', price: 0 },
    storage: { value: '1tb', price: 0 }
  };

  // Helper to open drawer
  function openDrawer(preselectedDevice = null) {
    overlay.classList.remove('pointer-events-none', 'opacity-0');
    overlay.classList.add('opacity-100');
    drawer.classList.remove('translate-x-full');
    drawer.classList.add('translate-x-0');
    document.body.classList.add('overflow-hidden'); // Disable page scroll

    // If a device type was pre-selected from a card click, apply it
    if (preselectedDevice) {
      applyPreselectedDevice(preselectedDevice);
    }
  }

  // Helper to close drawer
  function closeDrawer() {
    overlay.classList.remove('opacity-100');
    overlay.classList.add('opacity-0');
    drawer.classList.remove('translate-x-0');
    drawer.classList.add('translate-x-full');
    document.body.classList.remove('overflow-hidden');
    
    // Add pointer events delay matching the animation duration
    setTimeout(() => {
      overlay.classList.add('pointer-events-none');
    }, 300);
  }

  // Pre-select platform based on CTA clicked
  function applyPreselectedDevice(device) {
    const targetBtn = Array.from(optionButtons).find(btn => 
      btn.getAttribute('data-option') === 'platform' && 
      btn.getAttribute('data-value') === device
    );
    if (targetBtn) {
      targetBtn.click();
    }
  }

  // Calculate and update total price
  function updatePrice() {
    const total = Object.values(specState).reduce((acc, current) => acc + current.price, 0);
    totalPriceEl.textContent = `$${total.toLocaleString()}`;
  }

  // Add click handlers for customizer buttons
  optionButtons.forEach(button => {
    button.addEventListener('click', () => {
      const optionType = button.getAttribute('data-option');
      const value = button.getAttribute('data-value');
      const price = parseInt(button.getAttribute('data-price') || '0', 10);

      // Update state
      specState[optionType] = { value, price };

      // Toggle active states within this specific option group
      const groupButtons = Array.from(optionButtons).filter(btn => btn.getAttribute('data-option') === optionType);
      groupButtons.forEach(btn => {
        btn.classList.remove('border-neon-glow', 'bg-neon-glow/10', 'text-primary', 'active');
        btn.classList.add('border-white/10', 'bg-transparent', 'text-on-surface-variant');
      });

      button.classList.remove('border-white/10', 'bg-transparent', 'text-on-surface-variant');
      button.classList.add('border-neon-glow', 'bg-neon-glow/10', 'text-primary', 'active');

      updatePrice();
    });
  });

  // Attach event listeners for drawers
  buildButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const deviceType = btn.getAttribute('data-device-type');
      openDrawer(deviceType);
    });
  });

  closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeDrawer();
  });

  // Handle reserve submission
  submitBtn.addEventListener('click', () => {
    const platformName = specState.platform.value.toUpperCase();
    const ramName = specState.ram.value.toUpperCase();
    const storageName = specState.storage.value.toUpperCase();
    
    closeDrawer();
    
    // Trigger successful reservation notification
    setTimeout(() => {
      showToast(`Reserved TECHSPEC ${platformName} (${ramName} RAM, ${storageName} SSD). Support will contact you shortly.`);
    }, 400);
  });
}

// ==========================================
// 2. RESPONSIVE MOBILE MENU
// ==========================================
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const overlay = document.getElementById('mobile-menu-overlay');
  const menu = document.getElementById('mobile-menu');
  const closeBtn = document.getElementById('close-mobile-menu');
  const menuLinks = overlay.querySelectorAll('a, button');

  function openMenu() {
    overlay.classList.remove('pointer-events-none', 'opacity-0');
    overlay.classList.add('opacity-100');
    menu.classList.remove('-translate-x-full');
    menu.classList.add('translate-x-0');
    document.body.classList.add('overflow-hidden');
  }

  function closeMenu() {
    overlay.classList.remove('opacity-100');
    overlay.classList.add('opacity-0');
    menu.classList.remove('translate-x-0');
    menu.classList.add('-translate-x-full');
    document.body.classList.remove('overflow-hidden');

    setTimeout(() => {
      overlay.classList.add('pointer-events-none');
    }, 300);
  }

  toggleBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeMenu();
  });

  // Close menu when a navigation link or button is clicked
  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

// ==========================================
// 3. INTERACTIVE SEARCH OVERLAY
// ==========================================
function initSearchOverlay() {
  const searchBtn = document.getElementById('search-btn');
  const overlay = document.getElementById('search-overlay');
  const closeBtn = document.getElementById('close-search');
  const searchInput = document.getElementById('search-input');

  function openSearch() {
    overlay.classList.remove('pointer-events-none', 'opacity-0');
    overlay.classList.add('opacity-100');
    document.body.classList.add('overflow-hidden');
    
    // Focus search input
    setTimeout(() => {
      searchInput.focus();
    }, 150);
  }

  function closeSearch() {
    overlay.classList.remove('opacity-100');
    overlay.classList.add('opacity-0');
    document.body.classList.remove('overflow-hidden');
    searchInput.value = ''; // clear query

    setTimeout(() => {
      overlay.classList.add('pointer-events-none');
    }, 300);
  }

  searchBtn.addEventListener('click', openSearch);
  closeBtn.addEventListener('click', closeSearch);

  // Close on Escape press
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('opacity-100')) {
      closeSearch();
    }
  });

  // Trigger simulated search on Enter
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && searchInput.value.trim() !== '') {
      const query = searchInput.value;
      closeSearch();
      setTimeout(() => {
        showToast(`Searching ecosystem specs for "${query}"...`);
      }, 300);
    }
  });
}

// ==========================================
// 4. SCROLL REVEAL ANIMATIONS
// ==========================================
function initScrollReveal() {
  // Add scroll reveal classes to sections and grid items
  const sections = document.querySelectorAll('section');
  const gridItems = document.querySelectorAll('.bento-item');
  const revealElements = [...sections, ...gridItems];

  revealElements.forEach(el => {
    el.classList.add('scroll-reveal');
  });

  // Setup Intersection Observer
  const observerOptions = {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        // Once revealed, we don't need to observe it anymore
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
}

// ==========================================
// 5. TOAST NOTIFICATION SYSTEM
// ==========================================
let toastTimeout;
function showToast(message, isSuccess = true) {
  const toast = document.getElementById('toast-alert');
  const toastIcon = document.getElementById('toast-icon');
  const toastMsg = document.getElementById('toast-message');

  // Clear running timers
  if (toastTimeout) {
    clearTimeout(toastTimeout);
  }

  // Update styles and text
  toastMsg.textContent = message;
  if (isSuccess) {
    toastIcon.textContent = 'check_circle';
    toastIcon.className = 'material-symbols-outlined text-neon-glow';
  } else {
    toastIcon.textContent = 'error';
    toastIcon.className = 'material-symbols-outlined text-error';
  }

  // Animate Toast In
  toast.classList.remove('pointer-events-none', 'opacity-0', 'translate-y-24');
  toast.classList.add('opacity-100', 'translate-y-0');

  // Slide Out after delay
  toastTimeout = setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'translate-y-24');
    setTimeout(() => {
      toast.classList.add('pointer-events-none');
    }, 300);
  }, 4000);
}
