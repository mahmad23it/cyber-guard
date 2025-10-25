// Basic UI interactions for CyberGuard Hub (client-side only)

// Navbar toggle for mobile
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    // Close nav on mobile when a link is clicked
    if (nav.classList.contains('open')) nav.classList.remove('open');

    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Demo "Quick Scan" (client-side simulated scanner)
const runScanBtn = document.getElementById('runScan');
const scanUrlInput = document.getElementById('scanUrl');
const scanResult = document.getElementById('scanResult');

function simulateScan(url) {
  // Very small client-side simulation: picks random "issues" to display
  const issues = [
    'No obvious X-Frame-Options header (clickjacking risk)',
    'Outdated platform detected — update recommended',
    'Missing Content-Security-Policy (CSP) — XSS risk',
    'Insecure cookies flagged (HttpOnly / Secure missing)',
    'No HSTS header present',
    'TLS configuration looks good (demo)'
  ];
  // Randomly pick 1–3 results
  const count = Math.floor(Math.random() * 3) + 1;
  const chosen = [];
  for (let i = 0; i < count; i++) {
    const pick = issues[Math.floor(Math.random() * issues.length)];
    if (!chosen.includes(pick)) chosen.push(pick);
  }
  return chosen;
}

runScanBtn.addEventListener('click', () => {
  const url = scanUrlInput.value.trim() || '(demo.site)';
  scanResult.classList.remove('hidden');
  scanResult.textContent = 'Scanning ' + url + ' ...';
  // small animation & delay to feel interactive
  document.querySelector('.scan-header .status').textContent = 'scanning';
  runScanBtn.disabled = true;

  setTimeout(() => {
    const results = simulateScan(url);
    const html = results.map(r => `• ${r}`).join('\n');
    scanResult.textContent = html;
    document.querySelector('.scan-header .status').textContent = 'complete';
    runScanBtn.disabled = false;
  }, 900 + Math.floor(Math.random() * 700));
});

// Contact form behavior (no backend) — shows confirmation
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  // Basic validation
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!name || !email || !message) {
    alert('Please fill in all fields before sending.');
    return;
  }

  // Demo behavior: show friendly confirmation and reset form
  alert(`Thanks, ${name}! Your message has been received. We will contact you at ${email} (demo).`);
  contactForm.reset();
});
