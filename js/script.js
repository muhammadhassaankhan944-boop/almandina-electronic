// ============ MOBILE NAV TOGGLE ============
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// ============ BACK TO TOP BUTTON ============
const topBtn = document.getElementById('topBtn');
if (topBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      topBtn.classList.add('show');
    } else {
      topBtn.classList.remove('show');
    }
  });
  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============ CATEGORY QUICK-JUMP ACTIVE STATE ============
const categoryNavLinks = document.querySelectorAll('.category-nav a');
if (categoryNavLinks.length) {
  const categorySections = Array.from(categoryNavLinks).map(link =>
    document.querySelector(link.getAttribute('href'))
  );

  window.addEventListener('scroll', () => {
    let current = '';
    categorySections.forEach(section => {
      if (!section) return;
      const top = section.offsetTop - 160;
      if (window.scrollY >= top) current = section.id;
    });
    categoryNavLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  });
}

// ============ CONTACT FORM (front-end only demo) ============
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    formNote.textContent = 'Thank you! Your message has been noted — we will contact you shortly.';
    formNote.style.color = '#2e7d32';
    contactForm.reset();
  });
}

// ============ FOOTER YEAR ============
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ============ PRODUCT CARDS (Products page) ============
// Each brand-product-grid container is populated with one card per brand
// for its category, using the single category image supplied on the page.
const BRANDS = ['Haier', 'Gree', 'PEL', 'Orient', 'Midea', 'Dawlance', 'Hisense', 'Panasonic'];
const BADGES = ['Best Seller', 'New', 'Hot Sale', 'Popular', 'Top Rated', 'Trending', 'Staff Pick', 'Great Value'];
const FEATURES = [
  ['fa-shield-halved', 'Official Warranty'],
  ['fa-truck-fast', 'Fast Delivery'],
  ['fa-credit-card', 'Easy Installments']
];

function buildProductCards() {
  const grids = document.querySelectorAll('.brand-product-grid');
  grids.forEach(grid => {
    const category = grid.getAttribute('data-category');
    const image = grid.getAttribute('data-image');
    if (!category || !image) return;

    let html = '';
    BRANDS.forEach((brand, i) => {
      const badge = BADGES[i % BADGES.length];
      // Deterministic pseudo-rating between 4.5 and 5.0
      const rating = (4.5 + ((i * 7) % 6) / 10).toFixed(1);
      const waMessage = encodeURIComponent(`Hi, I'm interested in the ${brand} ${category} available at Al Madina Electronics.`);

      html += `
        <div class="product-card-v2">
          <div class="pcv2-img">
            <span class="pcv2-badge">${badge}</span>
            <img src="${image}" alt="${brand} ${category}">
          </div>
          <div class="pcv2-body">
            <span class="pcv2-brand">${brand}</span>
            <h3>${brand} ${category}</h3>
            <div class="pcv2-price">Call for Latest Price</div>
            <div class="pcv2-rating"><i class="fa-solid fa-star"></i>${rating} Customer Rating</div>
            <div class="pcv2-meta">
              ${FEATURES.map(f => `<span><i class="fa-solid ${f[0]}"></i>${f[1]}</span>`).join('')}
            </div>
            <div class="pcv2-actions">
              <a href="https://wa.me/923122610626?text=${waMessage}" target="_blank" class="btn pcv2-wa"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
              <a href="contact.html" class="btn btn-primary">View Details</a>
            </div>
          </div>
        </div>`;
    });
    grid.innerHTML = html;
  });
}
buildProductCards();

// ============ BLOG TOGGLE (Blog page) ============
document.querySelectorAll('.blog-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const full = btn.nextElementSibling;
    if (!full) return;
    const isOpen = full.classList.toggle('show');
    btn.classList.toggle('open', isOpen);
    btn.innerHTML = isOpen
      ? 'Show Less <i class="fa-solid fa-chevron-down"></i>'
      : 'Read Full Article <i class="fa-solid fa-chevron-down"></i>';
  });
});

// ============ GALLERY LIGHTBOX ============
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('show');
    });
  });

  lightboxClose.addEventListener('click', () => lightbox.classList.remove('show'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('show');
  });
}
