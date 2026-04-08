/* ================================================
   CapitaOne – Interactive JS
   1. Language Dropdown
   2. Membership Card Slider
   3. FAQ Accordion
   ================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ── 1. LANGUAGE DROPDOWN ─────────────────────── */
  const langBtn      = document.getElementById('lang-btn');
  const langDropdown = document.getElementById('lang-dropdown');
  const langChevron  = document.getElementById('lang-chevron');
  const langText     = document.getElementById('lang-text');

  if (langBtn && langDropdown) {
    // Toggle open/close on button click
    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = langDropdown.classList.toggle('open');
      langChevron && langChevron.classList.toggle('open', isOpen);
    });

    // Handle language selection
    langDropdown.querySelectorAll('.lang-option').forEach(function (option) {
      option.addEventListener('click', function (e) {
        e.stopPropagation();
        const selected = option.getAttribute('data-lang');
        if (langText) langText.textContent = selected;

        // Mark active
        langDropdown.querySelectorAll('.lang-option').forEach(o => o.classList.remove('active'));
        option.classList.add('active');

        // Close dropdown
        langDropdown.classList.remove('open');
        langChevron && langChevron.classList.remove('open');
      });
    });

    // Close when clicking outside
    document.addEventListener('click', function () {
      langDropdown.classList.remove('open');
      langChevron && langChevron.classList.remove('open');
    });
  }

  /* ── 2. MEMBERSHIP CARD SLIDER ────────────────── */
  const track    = document.getElementById('card-track');
  const prevBtn  = document.getElementById('prev-btn');
  const nextBtn  = document.getElementById('next-btn');
  const dotsWrap = document.getElementById('card-dots');

  if (track && prevBtn && nextBtn) {
    const cards        = track.querySelectorAll('.card-1');
    const totalCards   = cards.length;
    let   currentIndex = 0;

    /* How many cards fit in viewport at once */
    function getVisibleCount() {
      const viewport = track.parentElement;
      if (!viewport) return 3;
      const vpWidth   = viewport.offsetWidth;
      const cardWidth = cards[0] ? cards[0].offsetWidth : 364; // 22.75rem ≈ 364px
      const gap       = 24; // 1.5rem
      return Math.max(1, Math.floor((vpWidth + gap) / (cardWidth + gap)));
    }

    function getCardStep() {
      if (!cards[0]) return 0;
      const gap = parseInt(getComputedStyle(track).gap) || 24;
      return cards[0].offsetWidth + gap;
    }

    function updateSlider() {
      const visible   = getVisibleCount();
      const maxIndex  = Math.max(0, totalCards - visible);
      currentIndex    = Math.min(currentIndex, maxIndex);

      const offset = currentIndex * getCardStep();
      track.style.transform = `translateX(-${offset}px)`;

      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex >= maxIndex;

      updateDots(currentIndex, maxIndex + 1);
    }

    function updateDots(active, total) {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot-item';
        dot.style.cssText = `
          width: ${i === active ? '1rem' : '0.375rem'};
          height: 0.375rem;
          border-radius: 999px;
          background-color: ${i === active ? '#382c25' : '#cdb9a4'};
          transition: all 0.3s ease;
          cursor: pointer;
        `;
        dot.addEventListener('click', function () {
          currentIndex = i;
          updateSlider();
        });
        dotsWrap.appendChild(dot);
      }
    }

    prevBtn.addEventListener('click', function () {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
      }
    });

    nextBtn.addEventListener('click', function () {
      const visible  = getVisibleCount();
      const maxIndex = Math.max(0, totalCards - visible);
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateSlider();
      }
    });

    // Touch / swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', function (e) {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', function (e) {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        const visible  = getVisibleCount();
        const maxIndex = Math.max(0, totalCards - visible);
        if (diff > 0 && currentIndex < maxIndex) {
          currentIndex++;
        } else if (diff < 0 && currentIndex > 0) {
          currentIndex--;
        }
        updateSlider();
      }
    }, { passive: true });

    // Re-calculate on resize
    let resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updateSlider, 150);
    });

    // Initial render
    updateSlider();
  }

  /* ── 3. FAQ ACCORDION ─────────────────────────── */
  const faqToggles = document.querySelectorAll('.faq-toggle');

  faqToggles.forEach(function (toggle) {
    const targetId = toggle.getAttribute('data-target');
    const content  = targetId ? document.getElementById(targetId) : null;
    const icon     = toggle.querySelector('.faq-icon');

    // Set initial state: items with class "open" start expanded
    if (toggle.classList.contains('open') && content) {
      content.classList.add('open');
    }

    toggle.addEventListener('click', function () {
      if (!content) return;
      const isOpen = content.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);

      // Swap icon src between plus and minus
      if (icon) {
        const isMinus = icon.src && icon.src.includes('minus');
        if (isOpen) {
          icon.src = isMinus ? icon.src : icon.src.replace('plus.svg', 'minus.svg');
        } else {
          icon.src = isMinus ? icon.src.replace('minus.svg', 'plus.svg') : icon.src;
        }
      }
    });
  });

  /* ── 4. APP REGISTRATION STEPS ──────────────────── */
const stepItems = document.querySelectorAll('.step-item');
const placeholderIcon = document.querySelector('.placeholder-icon');

stepItems.forEach(function (item) {
  item.addEventListener('click', function () {

    // remove active
    stepItems.forEach(i => {
      i.querySelector('.step').classList.remove('active');
      i.querySelector('.step-text').classList.remove('active');
    });

    // add active
    item.querySelector('.step').classList.add('active');
    item.querySelector('.step-text').classList.add('active');

    // đổi ảnh
    if (placeholderIcon && item.hasAttribute('data-image')) {
      const imageSrc = item.getAttribute('data-image'); // ✅ FIX
      placeholderIcon.src = imageSrc;
    }
  });
});

});