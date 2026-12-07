(function () {
var d = document, b = d.querySelector('.burger'), n = d.getElementById('menu');
if (b) {
b.onclick = function () {
var o = n.classList.toggle('buka');
b.setAttribute('aria-expanded', o);
b.setAttribute('aria-label', o ? 'Tutup menu' : 'Buka menu');
};
d.addEventListener('keydown', function (e) {
if (e.key === 'Escape' && n.classList.contains('buka')) { b.click(); b.focus(); }
});
}
var h = d.querySelector('.hero'), tb = h && h.querySelector('.tab');
if (tb && tb.querySelector('button')) {
var sl = h.querySelectorAll('.sl'), tn = tb.querySelectorAll('button'), ke = 0, jm;
var pilih = function (i) {
ke = (i + sl.length) % sl.length;
sl.forEach(function (x, j) { x.classList.toggle('on', j === ke); });
tn.forEach(function (x, j) { x.setAttribute('aria-pressed', j === ke); });
};
var jalan = function () {
clearInterval(jm);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) jm = setInterval(function () { pilih(ke + 1); }, 7000);
};
tb.hidden = false;
tn.forEach(function (x, j) { x.onclick = function () { pilih(j); jalan(); }; });
h.addEventListener('mouseenter', function () { clearInterval(jm); h.setAttribute('data-diam', ''); });
h.addEventListener('mouseleave', function () { h.removeAttribute('data-diam'); pilih(ke); jalan(); });
jalan();
}
var s = d.querySelector('.sar');
if (s) {
s.hidden = false;
s.onclick = function (e) {
var t = e.target.closest('button');
if (!t) return;
s.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === t); });
d.querySelectorAll('.por li').forEach(function (l) { l.hidden = t.value !== 'semua' && l.dataset.b !== t.value; });
};
var dariHash = function () {
var k = location.hash.slice(1);
s.querySelectorAll('button').forEach(function (t) { if (k && t.value === k) t.click(); });
};
dariHash();
window.addEventListener('hashchange', dariHash);
}
var g = d.querySelector('[data-lb]');
if (g && window.HTMLDialogElement) {
var m = d.createElement('dialog'), cur = 0, list = [];
m.className = 'lb';
m.setAttribute('aria-label', 'Foto proyek');
m.innerHTML = '<img alt=""><div class="bar"><p></p><button aria-label="Foto sebelumnya">&larr;</button><button aria-label="Foto berikutnya">&rarr;</button><button aria-label="Tutup">&times;</button></div>';
d.body.appendChild(m);
var im = m.querySelector('img'), cp = m.querySelector('p'), bt = m.querySelectorAll('button');
var show = function (i) {
cur = (i + list.length) % list.length;
var a = list[cur];
im.width = a.dataset.w; im.height = a.dataset.h;
im.src = a.href; im.alt = a.querySelector('img').alt;
cp.textContent = (a.querySelector('b') || a).textContent.trim();
};
g.addEventListener('click', function (e) {
var a = e.target.closest('a[data-w]');
if (!a || e.ctrlKey || e.metaKey) return;
e.preventDefault();
list = [].slice.call(g.querySelectorAll('li:not([hidden]) a[data-w]'));
show(list.indexOf(a));
m.showModal();
});
bt[0].onclick = function () { show(cur - 1); };
bt[1].onclick = function () { show(cur + 1); };
bt[2].onclick = function () { m.close(); };
m.addEventListener('click', function (e) { if (e.target === m) m.close(); });
m.addEventListener('keydown', function (e) {
if (e.key === 'ArrowLeft') show(cur - 1);
if (e.key === 'ArrowRight') show(cur + 1);
});
}
})();