import './style.css';
import { Navbar, setupNavbar } from './components/navbar.js';
import { Footer } from './components/footer.js';
import { renderHome } from './pages/home.js';
import { renderLive, setupLive } from './pages/live.js';
import { renderUpload, setupUpload } from './pages/upload.js';
import { renderDesign, setupDesign } from './pages/design.js';

// Simple SPA Router
const routes = {
  '/': { render: renderHome, setup: () => {} },
  '/live': { render: renderLive, setup: setupLive },
  '/upload': { render: renderUpload, setup: setupUpload },
  '/design': { render: renderDesign, setup: setupDesign }
};

let cleanupCurrentPage = null;

function navigateTo(url) {
  history.pushState(null, null, url);
  router();
}

function router() {
  const path = window.location.pathname;
  const route = routes[path] || routes['/'];
  
  if (cleanupCurrentPage) {
    cleanupCurrentPage();
    cleanupCurrentPage = null;
  }

  const app = document.getElementById('app');
  app.innerHTML = `
    ${Navbar()}
    <main class="main-content">
      ${route.render()}
    </main>
    ${Footer()}
  `;

  setupNavbar();
  const cleanup = route.setup();
  if (typeof cleanup === 'function') {
    cleanupCurrentPage = cleanup;
  }

  // Intercept links
  document.querySelectorAll('[data-link]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(e.currentTarget.getAttribute('href'));
    });
  });
}

window.addEventListener('popstate', router);
document.addEventListener('DOMContentLoaded', router);
