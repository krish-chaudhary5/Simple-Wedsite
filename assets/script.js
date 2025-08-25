
// Theme toggle with localStorage
(function() {
  const root = document.documentElement;
  const current = localStorage.getItem('theme') || 'light';
  root.setAttribute('data-bs-theme', current);
  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.addEventListener('click', () => {
      const newTheme = root.getAttribute('data-bs-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-bs-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      btn.querySelector('i').className = newTheme === 'light' ? 'bi bi-sun-fill me-1' : 'bi bi-moon-stars-fill me-1';
    });
  }
})();

// Back to top
document.getElementById('backToTop')?.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mark active nav link based on path
(function() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar .nav-link').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active', 'fw-semibold');
  });
})();

// Index page: filter cards
(function() {
  const input = document.getElementById('cardFilter');
  const cards = document.querySelectorAll('#topicCards .topic-card');
  if (!input || !cards.length) return;
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    cards.forEach(c => {
      const keywords = (c.getAttribute('data-keywords') || '').toLowerCase();
      const text = c.innerText.toLowerCase();
      const match = !q || keywords.includes(q) || text.includes(q);
      c.style.display = match ? '' : 'none';
    });
  });
})();

// Enable copy buttons on code samples
(function() {
  document.querySelectorAll('pre.code-sample').forEach(pre => {
    const btn = document.createElement('button');
    btn.className = 'btn btn-sm btn-outline-secondary copy-btn';
    btn.innerHTML = '<i class="bi bi-clipboard"></i> Copy';
    btn.addEventListener('click', async () => {
      const code = pre.querySelector('code')?.innerText || '';
      try {
        await navigator.clipboard.writeText(code);
        btn.innerHTML = '<i class="bi bi-clipboard-check"></i> Copied!';
        setTimeout(() => btn.innerHTML = '<i class="bi bi-clipboard"></i> Copy', 1500);
      } catch (e) {
        btn.innerHTML = 'Copy failed';
        setTimeout(() => btn.innerHTML = '<i class="bi bi-clipboard"></i> Copy', 1500);
      }
    });
    pre.appendChild(btn);
  });
})();

// HTML page: Bootstrap validation example
(function() {
  const forms = document.querySelectorAll('.needs-validation');
  if (!forms.length) return;
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });
})();

// Fullstack page: mock API fetch
document.getElementById('mockApiBtn')?.addEventListener('click', async () => {
  const out = document.getElementById('mockApiResult');
  out.innerHTML = '<div class="text-muted small">Loading...</div>';
  // Fake API with a local blob
  const data = await new Promise(r => setTimeout(() => r({ status: 'ok', message: 'Hello from a mock API!', time: new Date().toLocaleString() }), 600));
  out.innerHTML = `<div class="alert alert-success">
    <div><strong>Status:</strong> ${data.status}</div>
    <div><strong>Message:</strong> ${data.message}</div>
    <div><strong>Time:</strong> ${data.time}</div>
  </div>`;
});

// JS page: greet + joke
document.getElementById('greetBtn')?.addEventListener('click', () => {
  const name = (document.getElementById('nameInput')?.value || 'there').trim();
  document.getElementById('greetOut').textContent = `Hi, ${name}!`;
});

document.getElementById('jokeBtn')?.addEventListener('click', async () => {
  const out = document.getElementById('jokeOut');
  out.innerHTML = 'Loading...';
  try {
    const res = await fetch('https://api.chucknorris.io/jokes/random');
    const data = await res.json();
    out.innerHTML = `<div class="alert alert-secondary">${data.value}</div>`;
  } catch (e) {
    out.innerHTML = `<div class="alert alert-warning">Could not fetch a joke. Are you offline?</div>`;
  }
});
