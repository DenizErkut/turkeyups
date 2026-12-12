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

  // ürün fotoğrafı büyütme (yerel <dialog>)
  // dil düğmesi: seçimi hatırla (otomatik dil yönlendirmesi bunu geçersiz kılmaz)
  document.querySelectorAll('.langs a[hreflang]').forEach(function (a) {
    a.addEventListener('click', function () { try { localStorage.setItem('lang', a.getAttribute('hreflang')); } catch (e) {} });
  });

  // görsel büyütme (tek ürün görseli ve katalog galerisi)
  var zoomBtns = Array.prototype.slice.call(document.querySelectorAll('button.zoom, button.gal'));
  if (zoomBtns.length && typeof HTMLDialogElement === 'function') {
    var dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.innerHTML = '<button type="button" class="lb-x"></button><img alt=""><button type="button" class="lb-nav lb-p"></button><button type="button" class="lb-nav lb-n"></button><div class="lb-count" dir="ltr"></div>';
    document.body.appendChild(dlg);
    var lbImg = dlg.querySelector('img'), lbX = dlg.querySelector('.lb-x'), lbP = dlg.querySelector('.lb-p'), lbN = dlg.querySelector('.lb-n'), lbC = dlg.querySelector('.lb-count');
    var rtl = getComputedStyle(document.documentElement).direction === 'rtl';
    var group = [], idx = 0, opener = null;
    function show(i) {
      idx = (i + group.length) % group.length;
      var b = group[idx];
      lbImg.src = b.getAttribute('data-zoom');
      lbImg.alt = b.getAttribute('data-alt') || '';
      lbC.textContent = group.length > 1 ? (idx + 1) + ' / ' + group.length : '';
    }
    zoomBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        opener = btn;
        var gal = btn.classList.contains('gal');
        group = gal ? zoomBtns.filter(function (x) { return x.classList.contains('gal'); }) : [btn];
        var wrap = btn.closest('[data-prev]');
        var many = group.length > 1;
        lbP.style.display = lbN.style.display = many ? '' : 'none';
        lbP.textContent = rtl ? '\u203a' : '\u2039';
        lbN.textContent = rtl ? '\u2039' : '\u203a';
        lbP.setAttribute('aria-label', wrap ? wrap.getAttribute('data-prev') : '');
        lbN.setAttribute('aria-label', wrap ? wrap.getAttribute('data-next') : '');
        lbX.setAttribute('aria-label', btn.getAttribute('data-close') || (wrap && wrap.getAttribute('data-close')) || 'Close');
        lbX.textContent = '\u00d7';
        show(group.indexOf(btn));
        dlg.showModal();
      });
    });
    lbP.addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
    lbN.addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
    dlg.addEventListener('keydown', function (e) {
      if (group.length < 2) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx + (rtl ? 1 : -1)); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + (rtl ? -1 : 1)); }
    });
    dlg.addEventListener('click', function () { dlg.close(); });
    lbX.addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('close', function () { if (opener) opener.focus(); });
  }

  // katalog şeridi okları
  document.querySelectorAll('.strip-wrap').forEach(function (w) {
    var strip = w.querySelector('.strip'), rtlS = getComputedStyle(strip).direction === 'rtl';
    ['p', 'n'].forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'sw-btn sw-' + k;
      b.setAttribute('aria-label', w.getAttribute(k === 'p' ? 'data-prev' : 'data-next') || '');
      b.textContent = (k === 'p') === rtlS ? '\u203a' : '\u2039';
      b.addEventListener('click', function () {
        var step = strip.clientWidth * 0.8 * (k === 'n' ? 1 : -1) * (rtlS ? -1 : 1);
        strip.scrollBy({ left: step, behavior: 'smooth' });
      });
      w.appendChild(b);
    });
    function toggle() { var more = strip.scrollWidth > strip.clientWidth + 4; w.querySelectorAll('.sw-btn').forEach(function (x) { x.style.display = more ? '' : 'none'; }); }
    toggle(); window.addEventListener('resize', toggle);

    if (!w.hasAttribute('data-auto')) return;
    var items = Array.prototype.slice.call(strip.children), cur = 0, paused = false, visible = false, lbOpen = false;
    var dots = document.createElement('div'); dots.className = 'dots';
    items.forEach(function (li, i) {
      var d = document.createElement('button'); d.type = 'button';
      d.setAttribute('aria-label', (i + 1) + ' / ' + items.length);
      d.addEventListener('click', function () { go(i); });
      dots.appendChild(d);
    });
    w.parentNode.appendChild(dots);
    function edge(li) { var s = strip.getBoundingClientRect(), r = li.getBoundingClientRect(); return rtlS ? r.right - s.right : r.left - s.left; }
    function mark() {
      var best = 0, bd = 1e9;
      items.forEach(function (li, i) { var dd = Math.abs(edge(li)); if (dd < bd) { bd = dd; best = i; } });
      cur = best;
      Array.prototype.forEach.call(dots.children, function (d, i) { d.setAttribute('aria-current', i === cur ? 'true' : 'false'); });
    }
    function go(i) { i = (i + items.length) % items.length; strip.scrollBy({ left: edge(items[i]), behavior: 'smooth' }); }
    strip.addEventListener('scroll', function () { window.requestAnimationFrame(mark); }, { passive: true });
    mark();
    ['mouseenter', 'focusin', 'touchstart'].forEach(function (ev) { w.addEventListener(ev, function () { paused = true; }, { passive: true }); });
    ['mouseleave', 'focusout'].forEach(function (ev) { w.addEventListener(ev, function () { paused = false; }); });
    w.addEventListener('touchend', function () { setTimeout(function () { paused = false; }, 6000); }, { passive: true });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(w);
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('button.gal')) lbOpen = true; });
    document.addEventListener('close', function () { lbOpen = false; }, true);
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) setInterval(function () { if (!paused && visible && !lbOpen && !document.hidden) var atEnd = Math.abs(strip.scrollLeft) >= strip.scrollWidth - strip.clientWidth - 4; go(atEnd ? 0 : cur + 1); }, 4500);
  });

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
