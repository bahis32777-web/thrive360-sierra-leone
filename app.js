document.querySelectorAll('[data-share]').forEach(a => {
  a.href = a.dataset.share + encodeURIComponent('https://thrive360-sierra-leone.netlify.app/');
  a.target = '_blank'; a.rel = 'noopener noreferrer';
});
const form = document.getElementById('signup'), status = document.getElementById('status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  status.textContent = 'Subscribing…';
  try {
    const res = await fetch('/', { method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString() });
    if (!res.ok) throw new Error();
    status.textContent = 'Subscribed. Thank you.'; form.reset();
  } catch { status.textContent = 'Signup failed. Try again or email us.'; }
});
