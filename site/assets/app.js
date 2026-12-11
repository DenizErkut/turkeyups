(function () {
  'use strict';
  // mobil menü
  var btn = document.querySelector('.menu');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
    });
  }

  // teklif formu → WhatsApp (varsayılan) veya e-posta; sunucuya veri gönderilmez
  document.querySelectorAll('form.quote').forEach(function (form) {
    var labels = {};
    try { labels = JSON.parse(form.getAttribute('data-labels') || '{}'); } catch (e) {}
    var notice = form.querySelector('.notice');
    function compose() {
      var f = form.elements;
      var name = (f.name.value || '').trim();
      var msg = (f.message.value || '').trim();
      if (!name || !msg) { if (notice) notice.textContent = form.getAttribute('data-required') || ''; (name ? f.message : f.name).focus(); return null; }
      if (notice) notice.textContent = '';
      var lines = [form.getAttribute('data-prefix') || ''];
      lines.push((labels.name || 'Name') + ': ' + name);
      if (f.email.value.trim()) lines.push((labels.email || 'Email') + ': ' + f.email.value.trim());
      if (f.phone.value.trim()) lines.push((labels.phone || 'Phone') + ': ' + f.phone.value.trim());
      if (f.product.value) lines.push((labels.product || 'Product') + ': ' + f.product.value);
      lines.push('', msg);
      return lines.join('\n');
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = compose();
      if (!text) return;
      window.open('https://wa.me/' + form.getAttribute('data-wa') + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
    var mailBtn = form.querySelector('[data-mailto]');
    if (mailBtn) mailBtn.addEventListener('click', function () {
      var text = compose();
      if (!text) return;
      var subject = form.getAttribute('data-prefix') || '';
      window.location.href = 'mailto:' + form.getAttribute('data-mail') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
    });
  });
})();
