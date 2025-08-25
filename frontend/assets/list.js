const listEl = document.getElementById('list');
const emptyEl = document.getElementById('empty');
const fCategory = document.getElementById('fCategory');
const fStatus = document.getElementById('fStatus');
const fQuery = document.getElementById('fQuery');
const applyBtn = document.getElementById('applyFilters');

async function load() {
  const params = new URLSearchParams();
  if (fCategory.value) params.set('category', fCategory.value);
  if (fStatus.value) params.set('status', fStatus.value);
  if (fQuery.value) params.set('q', fQuery.value.trim());
  const url = `${API_BASE}/api/donations?${params.toString()}`;
  const res = await fetch(url);
  const items = await res.json();
  render(items);
}

function render(items) {
  listEl.innerHTML = '';
  if (!items || !items.length) {
    emptyEl.style.display = 'block';
    return;
  }
  emptyEl.style.display = 'none';
  items.forEach(d => {
    const li = document.createElement('li');
    li.className = 'item';
    li.innerHTML = `
      <div><span class="chip">${d.category}</span> <span class="chip">${d.status}</span></div>
      <h3>${d.title}</h3>
      <p class="muted">${d.description || ''}</p>
      <div>Qty: ${d.quantity || '-'} • Location: ${d.location}</div>
      <div>Contact: ${d.contact}</div>
      <div class="muted">Posted: ${new Date(d.createdAt).toLocaleString()}</div>
      <footer>
        ${d.status === 'available' ? `<button data-id="${d._id}" class="claim">Mark as Claimed</button>` : ''}
      </footer>
    `;
    listEl.appendChild(li);
  });

  listEl.querySelectorAll('button.claim').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-id');
      const res = await fetch(`${API_BASE}/api/donations/${id}/claim`, { method: 'PATCH' });
      await res.json();
      load();
    });
  });
}

applyBtn.addEventListener('click', load);
load();
