export function Navbar() {
  return `
    <nav class="navbar">
      <a href="/" class="navbar-brand" data-link>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
          <rect width="64" height="64" rx="16" fill="#0f0f23"/>
          <path d="M32 12a6 6 0 0 1 6 6v12a6 6 0 0 1-12 0V18a6 6 0 0 1 6-6z" fill="#a5b4fc"/>
          <path d="M20 28v2a12 12 0 0 0 24 0v-2" stroke="#a5b4fc" stroke-width="3" stroke-linecap="round"/>
          <line x1="32" y1="42" x2="32" y2="50" stroke="#a5b4fc" stroke-width="3" stroke-linecap="round"/>
          <line x1="25" y1="50" x2="39" y2="50" stroke="#a5b4fc" stroke-width="3" stroke-linecap="round"/>
        </svg>
        <span>VoxScribe</span>
      </a>
      <button class="mobile-toggle" aria-label="Toggle Navigation">☰</button>
      <ul class="navbar-links">
        <li><a href="/live" data-link>Live Transcription</a></li>
        <li><a href="/upload" data-link>File Upload</a></li>
        <li><a href="/design" data-link>Design Docs</a></li>
      </ul>
    </nav>
  `;
}

export function setupNavbar() {
  const toggle = document.querySelector('.mobile-toggle');
  const links = document.querySelector('.navbar-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });
  }

  // Set active link
  const path = window.location.pathname;
  document.querySelectorAll('.navbar-links a').forEach(a => {
    if (a.getAttribute('href') === path) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });
}
