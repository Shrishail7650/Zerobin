const form = document.getElementById('donationForm');
const msg = document.getElementById('msg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  msg.textContent = 'Submitting...';

  const payload = {
    category: document.getElementById('category').value,
    title: document.getElementById('title').value,
    description: document.getElementById('description').value,
    quantity: document.getElementById('quantity').value,
    location: document.getElementById('location').value,
    contact: document.getElementById('contact').value,
    donorName: document.getElementById('donorName').value,
    expiresAt: document.getElementById('expiresAt').value ? new Date(document.getElementById('expiresAt').value) : undefined
  };

  try {
    const res = await fetch(`${API_BASE}/api/donations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed');
    msg.textContent = '✅ Donation submitted!';
    form.reset();
  } catch (err) {
    msg.textContent = '❌ ' + err.message;
  }
});
