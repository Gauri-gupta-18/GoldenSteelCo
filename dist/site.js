const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#mobile-nav');
const mobileActionBar = document.querySelector('.mobile-action-bar');
let nearContact = false;

function syncMobileBar() {
  if (!mobileActionBar) return;
  const alwaysVisible = mobileActionBar.dataset.alwaysVisible === 'true';
  const passedHero = alwaysVisible || window.scrollY > 220;
  const menuOpen = !navigation.hidden;
  mobileActionBar.classList.toggle('is-visible', passedHero && !menuOpen);
  mobileActionBar.classList.toggle('is-hidden-near-contact', nearContact || menuOpen);
}

function toggleMenu(open) {
  navigation.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  syncMobileBar();
}
menuButton.addEventListener('click', () => toggleMenu(navigation.hidden));
navigation.addEventListener('click', () => toggleMenu(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !navigation.hidden) {
    toggleMenu(false);
    menuButton.focus();
  }
});
window.matchMedia('(max-width:680px)').addEventListener('change', () => toggleMenu(false));

if (mobileActionBar) {
  window.addEventListener('scroll', syncMobileBar, { passive: true });
  const contactSection = document.querySelector('#contact');
  if (contactSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        nearContact = entries.some(entry => entry.isIntersecting);
        syncMobileBar();
      },
      { threshold: 0.12 }
    );
    observer.observe(contactSection);
  }
  syncMobileBar();
}

const hero = document.querySelector('.hero');
const slides = Array.from(document.querySelectorAll('.hero-image'));
const dots = Array.from(document.querySelectorAll('[data-slide-to]'));
if (slides.length) {
  const names = ['HR Coils', 'Sheets', 'Plates', 'CTL Sheets'];
  let selected = 0;

  function goToSlide(index) {
    slides[selected].classList.remove('shown');
    if (dots[selected]) {
      dots[selected].classList.remove('active');
      dots[selected].setAttribute('aria-pressed', 'false');
    }
    selected = (index + slides.length) % slides.length;
    slides[selected].classList.add('shown');
    if (dots[selected]) {
      dots[selected].classList.add('active');
      dots[selected].setAttribute('aria-pressed', 'true');
    }
    document.querySelector('.slide-title').textContent = names[selected];
    document.querySelector('#slide-count').textContent = String(selected + 1).padStart(2, '0');
  }

  document.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => goToSlide(selected + Number(button.dataset.step)));
  });
  dots.forEach(dot => {
    dot.addEventListener('click', () => goToSlide(Number(dot.dataset.slideTo)));
  });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && hero) {
    let autoTimer = setInterval(() => goToSlide(selected + 1), 5500);
    const pause = () => {
      clearInterval(autoTimer);
      autoTimer = null;
    };
    const resume = () => {
      if (!autoTimer) {
        autoTimer = setInterval(() => goToSlide(selected + 1), 5500);
      }
    };
    hero.addEventListener('mouseenter', pause);
    hero.addEventListener('mouseleave', resume);
    hero.addEventListener('focusin', pause);
    hero.addEventListener('focusout', resume);
  }
}

document.querySelectorAll('[data-copy-text]').forEach(button => {
  button.addEventListener('click', async () => {
    const label = button.querySelector('span');
    const original = label.textContent;
    const text = button.dataset.copyText;
    try {
      await navigator.clipboard.writeText(text);
      label.textContent = 'Address copied';
    } catch {
      label.textContent = 'Use map link';
    }
    setTimeout(() => {
      label.textContent = original;
    }, 2200);
  });
});

function buildEnquiryDetails(form) {
  const data = new FormData(form);
  const product = String(data.get('product') || 'Steel');
  const specs = String(data.get('specs') || '').trim() || 'To be discussed';
  const qty = String(data.get('qty') || '').trim() || 'To be discussed';
  const subject = product + ' enquiry – Golden Steel Co.';
  const body =
    'Hello Amit,\n\nI would like to enquire about ' +
    product +
    '.\n\nGrade / Dimensions: ' +
    specs +
    '\nQuantity: ' +
    qty +
    '\n\nName and company: \nContact number: ';
  return { subject, body };
}

document.querySelectorAll('.enquiry-form').forEach(form => {
  const note = form.querySelector('.enquiry-note');
  const setNote = message => {
    if (!note) return;
    note.textContent = message;
  };

  form.addEventListener('submit', event => {
    event.preventDefault();
    const { subject, body } = buildEnquiryDetails(form);
    const email = form.dataset.email;
    setNote('Opening your email draft…');
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });

  const waButton = form.querySelector('.enquiry-wa');
  if (waButton) {
    waButton.addEventListener('click', () => {
      const { body } = buildEnquiryDetails(form);
      const whatsapp = form.dataset.whatsapp;
      setNote('Opening WhatsApp enquiry…');
      window.open('https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(body), '_blank', 'noopener');
    });
  }
});
