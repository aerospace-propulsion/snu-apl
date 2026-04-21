/* nav.js — mobile hamburger toggle */
(function () {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  // Insert hamburger button
  const btn = document.createElement('button');
  btn.className = 'nav__hamburger';
  btn.setAttribute('aria-label', '메뉴 열기');
  btn.innerHTML = `<span></span><span></span><span></span>`;
  nav.appendChild(btn);

  const links = nav.querySelector('.nav__links');

  btn.addEventListener('click', function () {
    const open = links.classList.toggle('nav__links--open');
    btn.setAttribute('aria-expanded', open);
  });

  // Close on outside click
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target)) {
      links.classList.remove('nav__links--open');
    }
  });

  // Mark active nav item
  const path = window.location.pathname;
  document.querySelectorAll('.nav__links > li > a').forEach(function (a) {
    const href = a.getAttribute('href');
    if (href && href !== '/' && path.startsWith(href)) {
      a.classList.add('active');
    }
  });
})();
