const fs = require('fs');
const path = require('path');

const pages = [
  { dir: 'uv-dtf-printing-chennai', title: 'UV DTF Printing', desc: 'Bottles, mugs, gifts.' },
  { dir: 'dtf-printing-chennai', title: 'DTF Printing', desc: 'T-shirts, uniforms.', videoBg: '/dtf-printing-bg.mp4' },
  { dir: 'laser-engraving-chennai', title: 'Laser Engraving', desc: 'Wood, metal, acrylic.' },
  { dir: 'laser-cutting-chennai', title: 'Laser Cutting', desc: 'Name boards, signage.' },
  { dir: 'lanyard-printing-chennai', title: 'Lanyard Printing', desc: 'Corporate and events.', videoBg: '/lanyard-printing-bg.mp4' },
  { dir: 'id-card-printing-chennai', title: 'ID Card Printing', desc: 'Schools and companies.' },
  { dir: 'corporate-gift-branding-chennai', title: 'Corporate Gift Branding', desc: 'End-to-end personalization.' }
];

const template = (page) => {
  const { title, desc, videoBg } = page;
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title} | Varnika Chennai</title>
    <meta name="description" content="${title} services in Chennai by Varnika. ${desc}" />
    <link rel="icon" type="image/png" href="/logo.png" />
    <link rel="stylesheet" href="/styles/main.css" />
  </head>
  <body>
    <!-- Header -->
    <header>
      <div class="container nav-container">
        <div class="logo">
          <a href="/" class="brand-link">
            <img src="/logo.png" alt="Varnika Logo" class="brand-logo-img" />
            <img src="/brand-name.png" alt="VARNIKA" class="brand-text-img" />
          </a>
        </div>
        <nav>
          <ul class="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/#services">Services</a></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>

    <section class="py-5 service-hero${videoBg ? ' has-video' : ''}">
      ${videoBg ? `
      <div class="hero-video-wrapper">
        <video src="${videoBg}" autoplay loop muted playsinline></video>
      </div>` : ''}
      <div class="container text-center">
        <h1 class="section-title mb-2">${title}</h1>
        <p class="${videoBg ? '' : 'text-muted '}service-hero-subtitle">${desc}</p>
        <div class="mt-4">
          <a href="/#contact?service=${encodeURIComponent(title)}" class="btn btn-primary">Request Quote</a>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer>
      <div class="container">
        <div class="logo footer-logo-container">
          <a href="/" class="footer-brand-link">
            <img src="/logo.png" alt="Varnika Logo" class="brand-logo-img" />
            <img src="/brand-name.png" alt="VARNIKA" class="footer-brand-text-img" />
          </a>
        </div>
        <p>Chennai's 24x7 Branding & Printing Partner</p>
        <p class="footer-contact">
          Contact: <a href="tel:04446551979">044 4655 1979</a> | 
          <a href="tel:9500967730">9500967730</a>
        </p>
        <p class="mt-2 footer-copyright">&copy; 2026 Varnika. All rights reserved.</p>
      </div>
    </footer>
    <script type="module" src="/js/main.js"></script>

    <!-- Floating Action Buttons -->
    <div class="fab-container">
      <a href="https://wa.me/919500967730" target="_blank" rel="noopener noreferrer" class="fab-btn fab-whatsapp" aria-label="Chat on WhatsApp">
        <span class="fab-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M16 2C8.28 2 2 8.28 2 16c0 2.52.68 4.88 1.86 6.92L2 30l7.32-1.82A13.94 13.94 0 0016 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm0 25.6a11.55 11.55 0 01-5.9-1.62l-.42-.25-4.34 1.08 1.1-4.22-.28-.44A11.56 11.56 0 014.4 16C4.4 9.6 9.6 4.4 16 4.4S27.6 9.6 27.6 16 22.4 27.6 16 27.6zm6.34-8.64c-.35-.17-2.06-1.02-2.38-1.14-.32-.11-.55-.17-.78.18-.23.35-.9 1.14-1.1 1.37-.2.23-.4.26-.75.09-.35-.17-1.47-.54-2.8-1.73-1.04-.93-1.74-2.07-1.94-2.42-.2-.35-.02-.54.15-.71.15-.15.35-.4.52-.61.17-.2.23-.35.35-.58.12-.23.06-.44-.03-.61-.09-.17-.78-1.89-1.07-2.59-.28-.68-.57-.59-.78-.6l-.67-.01c-.23 0-.61.09-.93.44-.32.35-1.22 1.19-1.22 2.9s1.25 3.37 1.42 3.6c.17.23 2.46 3.76 5.96 5.27.83.36 1.48.57 1.99.73.84.27 1.6.23 2.2.14.67-.1 2.06-.84 2.35-1.66.29-.82.29-1.52.2-1.66-.08-.15-.31-.24-.66-.41z"/></svg>
        </span>
        <span class="fab-label">WhatsApp Us</span>
      </a>
      <a href="tel:9500967730" class="fab-btn fab-call" aria-label="Call us">
        <span class="fab-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M27.1 20.6c-1.4-1.4-3.1-1.4-4.5 0l-1.8 1.8c-.15-.08-2.7-1.38-5.38-4.06-2.68-2.68-3.98-5.23-4.06-5.38l1.8-1.8c1.4-1.4 1.4-3.1 0-4.5L10.5 4c-1.4-1.4-3.1-1.4-4.5 0L4.2 5.8C2.62 7.38 2.1 9.38 2.7 11.66c.88 3.36 3.5 7.3 7.3 11.1 3.8 3.8 7.74 6.42 11.1 7.3.78.2 1.52.3 2.22.3 1.56 0 2.96-.5 4.08-1.56l1.76-1.76c1.4-1.4 1.4-3.1 0-4.5l-2.06-1.94z"/></svg>
        </span>
        <span class="fab-label">Call Now</span>
      </a>
    </div>
  </body>
</html>`;
};

pages.forEach(page => {
  const dirPath = path.join(__dirname, page.dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath);
  }
  fs.writeFileSync(path.join(dirPath, 'index.html'), template(page));
});

console.log('Pages generated successfully!');
