(function () {
  if (window.lucide) {
    lucide.createIcons();
  }

  const VALID_PAGES = ['home', 'rooms', 'about', 'tours', 'destinations', 'contact'];
  const TOUR_PAGES = ['tours', 'destinations'];
  const PAGE_TITLES = {
    home: 'Sai Palace Ayodhya | Hotel & Rooms on Airport Road',
    rooms: 'Rooms & Gallery | Hotel Sai Palace Ayodhya',
    about: 'About Hotel | Hotel Sai Palace Ayodhya',
    tours: 'Tour Packages | Sai Tour & Travels Ayodhya',
    destinations: 'Destinations & Transport | Sai Tour & Travels Ayodhya',
    contact: 'Contact & Booking | Sai Palace & Sai Tour & Travels'
  };

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const brandHotel = document.getElementById('brandHotel');
  const brandTours = document.getElementById('brandTours');
  const footerHotel = document.getElementById('footerHotel');
  const footerTours = document.getElementById('footerTours');
  const floatingWhatsapp = document.getElementById('floatingWhatsapp');

  let activeBusiness = 'hotel';

  function updateBusinessChrome(biz) {
    activeBusiness = biz;
    const isTours = biz === 'tours';
    if (brandHotel) brandHotel.classList.toggle('hidden', isTours);
    if (brandTours) brandTours.classList.toggle('hidden', !isTours);
    if (footerHotel) footerHotel.classList.toggle('hidden', isTours);
    if (footerTours) footerTours.classList.toggle('hidden', !isTours);
    if (floatingWhatsapp) {
      floatingWhatsapp.href = isTours
        ? 'https://wa.me/918081025310?text=' + encodeURIComponent('Hello Sai Tour & Travels Ayodhya, I would like to enquire about a tour package or transport.')
        : 'https://wa.me/918081025310?text=' + encodeURIComponent('Hello Hotel Sai Palace Ayodhya, I would like to enquire about a room booking.');
    }
  }

  function switchContactTab(biz) {
    const isTours = biz === 'tours';
    const panelHotel = document.getElementById('contactPanelHotel');
    const panelTours = document.getElementById('contactPanelTours');
    const tabHotel = document.getElementById('contactTabHotel');
    const tabTours = document.getElementById('contactTabTours');

    if (panelHotel) panelHotel.classList.toggle('hidden', isTours);
    if (panelTours) panelTours.classList.toggle('hidden', !isTours);

    if (tabHotel) {
      tabHotel.classList.toggle('bg-white', !isTours);
      tabHotel.classList.toggle('text-brand-700', !isTours);
      tabHotel.classList.toggle('shadow-sm', !isTours);
      tabHotel.classList.toggle('text-stone-600', isTours);
    }
    if (tabTours) {
      tabTours.classList.toggle('bg-white', isTours);
      tabTours.classList.toggle('text-slate-900', isTours);
      tabTours.classList.toggle('shadow-sm', isTours);
      tabTours.classList.toggle('text-stone-600', !isTours);
    }

    updateBusinessChrome(biz);
  }

  document.querySelectorAll('.contact-tab-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      switchContactTab(btn.getAttribute('data-contact-switch') || 'hotel');
    });
  });

  function getRouteFromHash() {
    const raw = (window.location.hash || '').replace(/^#\/?/, '').toLowerCase();
    return VALID_PAGES.includes(raw) ? raw : 'home';
  }

  function navigateTo(page, updateHash, contactBiz) {
    const target = VALID_PAGES.includes(page) ? page : 'home';
    VALID_PAGES.forEach(function (p) {
      const el = document.getElementById('page-' + p);
      if (el) el.classList.toggle('hidden', p !== target);
    });

    if (target === 'contact') {
      switchContactTab(contactBiz || activeBusiness);
    } else {
      updateBusinessChrome(TOUR_PAGES.includes(target) ? 'tours' : 'hotel');
    }

    document.querySelectorAll('.desktop-nav-link').forEach(function (link) {
      const isActive = link.getAttribute('data-route') === target;
      link.classList.toggle('bg-brand-50', isActive);
      link.classList.toggle('text-brand-700', isActive);
      link.classList.toggle('font-semibold', isActive);
      link.classList.toggle('text-stone-600', !isActive);
    });

    document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      const isActive = link.getAttribute('data-route') === target;
      link.classList.toggle('bg-brand-50', isActive);
      link.classList.toggle('text-brand-700', isActive);
      link.classList.toggle('font-semibold', isActive);
      link.classList.toggle('text-stone-700', !isActive);
    });

    document.title = PAGE_TITLES[target] || PAGE_TITLES.home;
    if (mobileMenu) mobileMenu.classList.add('hidden');

    if (updateHash) {
      const nextHash = '#/' + target;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Tour package tab switcher
  function selectTourTab(tabId) {
    ['pkg1', 'pkg2', 'pkg3'].forEach(function (id) {
      const panel = document.getElementById('panel-' + id);
      if (panel) panel.classList.toggle('hidden', id !== tabId);
    });
    document.querySelectorAll('.pkg-tab-btn').forEach(function (btn) {
      const active = btn.getAttribute('data-pkg-tab') === tabId;
      btn.classList.toggle('bg-slate-900', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('border-slate-900', active);
      btn.classList.toggle('shadow-sm', active);
      btn.classList.toggle('bg-white', !active);
      btn.classList.toggle('text-stone-700', !active);
      btn.classList.toggle('border-stone-300', !active);
    });
  }

  document.querySelectorAll('.pkg-tab-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectTourTab(btn.getAttribute('data-pkg-tab'));
    });
  });

  document.querySelectorAll('.nav-route').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      const route = el.getAttribute('data-route') || 'home';
      const contactBiz = el.getAttribute('data-contact-tab');
      navigateTo(route, true, contactBiz);
    });
  });

  window.addEventListener('hashchange', function () {
    navigateTo(getRouteFromHash(), false);
  });

  navigateTo(getRouteFromHash(), false);

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function () {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Gallery items (6 authentic hotel room photos)
  const galleryPhotos = [
    {
      src: "images/room-classic-1.jpg",
      caption: "Classic Room — ₹1,000 / night"
    },
    {
      src: "images/room-deluxe-1.jpg",
      caption: "Deluxe Room — ₹1,400 / night"
    },
    {
      src: "images/room-luxury.jpg",
      caption: "Luxury Room — ₹1,800 / night"
    },
    {
      src: "images/room-deluxe-2.jpg",
      caption: "Deluxe Room — Study Desk & Seating (₹1,400 / night)"
    },
    {
      src: "images/room-classic-2.jpg",
      caption: "Classic Room — Warm Lighting View (₹1,000 / night)"
    },
    {
      src: "images/room-hero.jpg",
      caption: "Bright Guest Room — Modern Interiors"
    }
  ];

  // Toast helper
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  let toastTimer = null;
  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.add('hidden');
    }, 3000);
  }

  function copyWithFallback(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg);
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (e) {
      showToast('Call 8081025310 to book');
    }
    document.body.removeChild(ta);
  }

  const copyContactBtn = document.getElementById('copyContactBtn');
  if (copyContactBtn) {
    copyContactBtn.addEventListener('click', function () {
      const text = [
        'Hotel Sai Palace Ayodhya',
        'Address: Near Coca-Cola Factory, Airport Road, Jhunjhunwala PG College, Hansapur, Ayodhya - 224001',
        'Phone / WhatsApp: 8081025310',
        'Email: hotelsaipalaceayodhya@gmail.com',
        'Instagram: @sai_palace_ayodhya'
      ].join('\n');
      copyWithFallback(text, 'Hotel contact details copied!');
    });
  }

  const copyToursContactBtn = document.getElementById('copyToursContactBtn');
  if (copyToursContactBtn) {
    copyToursContactBtn.addEventListener('click', function () {
      const text = [
        'Sai Tour & Travels Ayodhya',
        'Destinations: Ayodhya • Varanasi • Prayagraj',
        'Phone / WhatsApp: 8081025310',
        'Email: saitourandtravelsayodhya@gmail.com'
      ].join('\n');
      copyWithFallback(text, 'Tours contact details copied!');
    });
  }

  // Book / Enquire buttons -> route to the matching business contact tab
  const roomSelect = document.getElementById('roomSelect');
  const guestNameInput = document.getElementById('guestName');
  const tourServiceSelect = document.getElementById('tourServiceSelect');
  const tourGuestNameInput = document.getElementById('tourGuestName');

  document.querySelectorAll('.book-room-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const biz = btn.getAttribute('data-book-business') || 'hotel';
      const val = btn.getAttribute('data-book-room');
      if (biz === 'tours') {
        if (tourServiceSelect && val) tourServiceSelect.value = val;
        navigateTo('contact', true, 'tours');
        if (tourGuestNameInput) setTimeout(function () { tourGuestNameInput.focus(); }, 300);
      } else {
        if (roomSelect && val) roomSelect.value = val;
        navigateTo('contact', true, 'hotel');
        if (guestNameInput) setTimeout(function () { guestNameInput.focus(); }, 300);
      }
      showToast('Selected ' + val);
    });
  });

  // Hotel Enquiry Builder
  function buildHotelMessage() {
    const name = (document.getElementById('guestName')?.value || '').trim();
    const room = document.getElementById('roomSelect')?.value || 'Room Enquiry';
    const checkIn = document.getElementById('checkIn')?.value || '';
    const checkOut = document.getElementById('checkOut')?.value || '';
    const guests = document.getElementById('guestsCount')?.value || '2 Guests';
    const notes = (document.getElementById('guestNotes')?.value || '').trim();

    const lines = ['Hello Hotel Sai Palace Ayodhya, I would like to enquire about a booking:'];
    if (name) lines.push('Name: ' + name);
    lines.push('Room / Service: ' + room);
    if (checkIn) lines.push('Check-in: ' + checkIn);
    if (checkOut) lines.push('Check-out: ' + checkOut);
    lines.push('Guests: ' + guests);
    if (notes) lines.push('Notes: ' + notes);
    lines.push('Please share availability and confirmation details.');
    return lines.join('\n');
  }

  const sendWhatsappBtn = document.getElementById('sendWhatsappBtn');
  if (sendWhatsappBtn) {
    sendWhatsappBtn.addEventListener('click', function () {
      const url = 'https://wa.me/918081025310?text=' + encodeURIComponent(buildHotelMessage());
      window.open(url, '_blank', 'noopener,noreferrer');
      showToast('Opening WhatsApp for Hotel Sai Palace...');
    });
  }

  const sendEmailBtn = document.getElementById('sendEmailBtn');
  if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', function () {
      const room = document.getElementById('roomSelect')?.value || 'Room Booking';
      const subject = 'Room Enquiry - ' + room + ' | Hotel Sai Palace Ayodhya';
      window.location.href = 'mailto:hotelsaipalaceayodhya@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(buildHotelMessage());
      showToast('Opening email to Hotel Sai Palace...');
    });
  }

  // Tours & Travels Enquiry Builder
  function buildTourMessage() {
    const name = (document.getElementById('tourGuestName')?.value || '').trim();
    const service = document.getElementById('tourServiceSelect')?.value || 'Tour Enquiry';
    const startDate = document.getElementById('tourStartDate')?.value || '';
    const travelers = document.getElementById('tourGuestsCount')?.value || '3–4 Travelers';
    const pickup = (document.getElementById('pickupLocation')?.value || '').trim();
    const notes = (document.getElementById('tourNotes')?.value || '').trim();

    const lines = ['Hello Sai Tour & Travels Ayodhya, I would like a quote for:'];
    if (name) lines.push('Name: ' + name);
    lines.push('Package / Vehicle: ' + service);
    if (startDate) lines.push('Travel Date: ' + startDate);
    lines.push('Travelers: ' + travelers);
    if (pickup) lines.push('Pickup / Drop Point: ' + pickup);
    if (notes) lines.push('Details: ' + notes);
    lines.push('Please share availability and quote details.');
    return lines.join('\n');
  }

  const sendTourWhatsappBtn = document.getElementById('sendTourWhatsappBtn');
  if (sendTourWhatsappBtn) {
    sendTourWhatsappBtn.addEventListener('click', function () {
      const url = 'https://wa.me/918081025310?text=' + encodeURIComponent(buildTourMessage());
      window.open(url, '_blank', 'noopener,noreferrer');
      showToast('Opening WhatsApp for Sai Tour & Travels...');
    });
  }

  const sendTourEmailBtn = document.getElementById('sendTourEmailBtn');
  if (sendTourEmailBtn) {
    sendTourEmailBtn.addEventListener('click', function () {
      const service = document.getElementById('tourServiceSelect')?.value || 'Tour Package';
      const subject = 'Tour Enquiry - ' + service + ' | Sai Tour & Travels Ayodhya';
      window.location.href = 'mailto:saitourandtravelsayodhya@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(buildTourMessage());
      showToast('Opening email to Sai Tour & Travels...');
    });
  }

  // Lightbox logic
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentIdx = 0;

  function openLightbox(idx) {
    currentIdx = (idx + galleryPhotos.length) % galleryPhotos.length;
    const item = galleryPhotos[currentIdx];
    if (lightboxImg) lightboxImg.src = item.src;
    if (lightboxCaption) lightboxCaption.textContent = item.caption + ' (' + (currentIdx + 1) + ' / ' + galleryPhotos.length + ')';
    if (lightboxModal) lightboxModal.classList.remove('hidden');
  }

  function closeLightbox() {
    if (lightboxModal) lightboxModal.classList.add('hidden');
  }

  document.querySelectorAll('[data-lightbox-index]').forEach(function (el) {
    el.addEventListener('click', function () {
      const idx = parseInt(el.getAttribute('data-lightbox-index'), 10);
      if (!isNaN(idx)) openLightbox(idx);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', function () { openLightbox(currentIdx - 1); });
  if (lightboxNext) lightboxNext.addEventListener('click', function () { openLightbox(currentIdx + 1); });

  if (lightboxModal) {
    lightboxModal.addEventListener('click', function (e) {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!lightboxModal || lightboxModal.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(currentIdx - 1);
    if (e.key === 'ArrowRight') openLightbox(currentIdx + 1);
  });
})();
