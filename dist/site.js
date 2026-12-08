const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#mobile-nav');
function toggleMenu(open) {
  navigation.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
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

document.querySelectorAll('.enquiry-form').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const product = String(data.get('product') || 'Steel');
    const specs = String(data.get('specs') || '').trim() || 'To be discussed';
    const qty = String(data.get('qty') || '').trim() || 'To be discussed';
    const email = form.dataset.email;
    const subject = encodeURIComponent(product + ' enquiry – Golden Steel Co.');
    const body = encodeURIComponent(
      'Hello Amit,\n\nI would like to enquire about ' +
        product +
        '.\n\nGrade / Dimensions: ' +
        specs +
        '\nQuantity: ' +
        qty +
        '\n\nName and company: \nContact number: '
    );
    window.location.href = 'mailto:' + email + '?subject=' + subject + '&body=' + body;
  });
});
