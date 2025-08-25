// Shared helpers
(function(){
  const stored = localStorage.getItem('apiBase') || 'http://localhost:5000';
  window.API_BASE = stored;
  window.setApiBase = function(url){
    if (!url) return;
    localStorage.setItem('apiBase', url);
    window.API_BASE = url;
    alert('API base set to ' + url);
  };

  const btn = document.getElementById('apiBtn');
  const dlg = document.getElementById('apiDialog');
  const input = document.getElementById('apiInput');
  const save = document.getElementById('saveApi');
  if (btn && dlg && input && save) {
    btn.addEventListener('click', () => {
      input.value = window.API_BASE;
      dlg.showModal();
    });
    save.addEventListener('click', () => {
      setApiBase(input.value.trim());
    });
  }
})();
