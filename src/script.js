

// ----------------------Navbar blur effect----------------------------->
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('main-navbar');
  const menuList = navbar ? navbar.querySelector('ul.md\\:flex') : null;
  let lastScrollY = window.scrollY;
  let scrollTimeout;

  const updateNavbarStyle = () => {
    if (!navbar) return;
    if (window.scrollY > 50) {
      navbar.classList.remove('bg-gradient-to-r', 'from-blue-100', 'to-yellow-100', 'shadow-sm');
      navbar.classList.add('bg-white/30', 'backdrop-blur-lg', 'shadow-md');
      if (menuList) menuList.classList.remove('shadow');
    } else {
      navbar.classList.add('bg-gradient-to-r', 'from-blue-100', 'to-yellow-100', 'shadow-sm');
      navbar.classList.remove('bg-white/30', 'backdrop-blur-lg', 'shadow-md');
      if (menuList) menuList.classList.add('shadow');
    }
  };

  window.addEventListener('scroll', () => {
    updateNavbarStyle();

    clearTimeout(scrollTimeout);

    if (window.scrollY > lastScrollY && window.scrollY > 100) {
      if (!navbar.classList.contains('navbar-hidden')) {
        navbar.classList.add('navbar-hidden');
        navbar.classList.remove('navbar-visible');
      }
    }

    if (window.scrollY < lastScrollY || window.scrollY < 100) {
      if (!navbar.classList.contains('navbar-visible')) {
        navbar.classList.add('navbar-visible');
        navbar.classList.remove('navbar-hidden');
      }
    }

    scrollTimeout = setTimeout(() => {
      if (!navbar.classList.contains('navbar-visible')) {
        navbar.classList.add('navbar-visible');
        navbar.classList.remove('navbar-hidden');
      }
    }, 3000);

    lastScrollY = window.scrollY;
  });

  updateNavbarStyle();
});


// -------------------------- Mobile menu (existing behavior) ------------------------->
function openMenu() {
  const el = document.getElementById('sideMenu');
  if (el) { el.classList.remove('-right-64'); el.classList.add('right-0'); }
}
function closeMenu() {
  const el = document.getElementById('sideMenu');
  if (el) { el.classList.remove('right-0'); el.classList.add('-right-64'); }
}
window.openMenu = openMenu;
window.closeMenu = closeMenu;



// -------------------------- Theme toggle --------------------------------->
(function () {
    try {
      const saved = localStorage.getItem('theme');
      const html = document.documentElement;
      if (saved === 'dark') html.classList.add('dark');
      else if (saved === 'light') html.classList.remove('dark');
      else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) html.classList.add('dark');
    } catch {}
  })();

  // Toggle + persist
  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('theme-toggle');
    const html = document.documentElement;
    if (!btn) return;

    btn.addEventListener('click', () => {
      const next = html.classList.contains('dark') ? 'light' : 'dark';
      html.classList.toggle('dark', next === 'dark');
      try { localStorage.setItem('theme', next); } catch {}
    });

    // Follow OS if user never chose manually
    const getSaved = () => {
      try { const v = localStorage.getItem('theme'); return v === 'dark' || v === 'light' ? v : null; } catch { return null; }
    };
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    const onChange = e => { if (!getSaved()) html.classList.toggle('dark', e.matches); };
    if (mq) mq.addEventListener ? mq.addEventListener('change', onChange) : mq.addListener && mq.addListener(onChange);
  });