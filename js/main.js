/**
 * Main JavaScript for DESIGN CAMPUS LP
 */

document.addEventListener('DOMContentLoaded', () => {
  initFaqAccordion();
  initTopButton();
  initSmoothScroll();
});

/**
 * FAQ アコーディオン
 */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq__item');

  items.forEach((item) => {
    const question = item.querySelector('.faq__question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      items.forEach((other) => {
        other.classList.remove('is-open');
        const btn = other.querySelector('.faq__question');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/**
 * TOPボタン（スクロール表示）
 */
function initTopButton() {
  const topBtn = document.getElementById('topBtn');
  if (!topBtn) return;

  const showThreshold = 400;

  window.addEventListener('scroll', () => {
    if (window.scrollY > showThreshold) {
      topBtn.classList.add('is-visible');
    } else {
      topBtn.classList.remove('is-visible');
    }
  });

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/**
 * スムーススクロール（ヘッダー高さ考慮）
 */
function initSmoothScroll() {
  const headerHeight = 82;
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}
