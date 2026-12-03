/* =========================================================
   Zenara — shop page filters (shop.html)
   Filters live in the URL, e.g.
   shop.html?cat=soap · shop.html?ing=olive,laurel · shop.html?tag=new&sort=newest
   ========================================================= */
'use strict';

Object.assign(I18N.en, {
  'shop.title': 'All products',
  'shop.sub': 'Natural care, handmade in Lebanon. Add to your bag and order on WhatsApp.',
  'shop.search': 'Search products or ingredients…',
  'shop.filters': 'Filters', 'shop.category': 'Category', 'shop.all': 'All',
  'shop.ingredient': 'Ingredient', 'shop.concern': 'Skin type', 'shop.collection': 'Collection',
  'shop.rating': 'Rating', 'shop.ratingAny': 'Any rating', 'shop.ratingMin': '{n} & up',
  'shop.sort': 'Sort by', 'shop.density': 'Grid size',
  'shop.results': '<strong>{n}</strong> products', 'shop.result1': '<strong>1</strong> product',
  'shop.clear': 'Clear all', 'shop.show': 'Show {n} results',
  'shop.none': 'No products match your filters', 'shop.noneSub': 'Try removing a filter — or ask us on WhatsApp, we may be able to help.',
  'shop.loadMore': 'Load more', 'shop.showing': 'Showing {a} of {b}',
  'shop.removeFilter': 'Remove filter',
  'tag.best': 'Best sellers', 'tag.new': 'New arrivals',
  'sort.featured': 'Featured', 'sort.rating': 'Top rated', 'sort.newest': 'Newest', 'sort.az': 'Name A–Z',
});
Object.assign(I18N.ar, {
  'shop.title': 'جميع المنتجات',
  'shop.sub': 'عناية طبيعية مصنوعة يدوياً في لبنان. أضيفوا إلى السلة واطلبوا عبر واتساب.',
  'shop.search': 'ابحث عن منتج أو مكوّن…',
  'shop.filters': 'الفلاتر', 'shop.category': 'الفئة', 'shop.all': 'الكل',
  'shop.ingredient': 'المكوّن', 'shop.concern': 'نوع البشرة', 'shop.collection': 'المجموعة',
  'shop.rating': 'التقييم', 'shop.ratingAny': 'أي تقييم', 'shop.ratingMin': '{n} فأكثر',
  'shop.sort': 'ترتيب حسب', 'shop.density': 'حجم الشبكة',
  'shop.results': '<strong>{n}</strong> منتج', 'shop.result1': '<strong>منتج واحد</strong>',
  'shop.clear': 'مسح الكل', 'shop.show': 'عرض {n} نتيجة',
  'shop.none': 'لا توجد منتجات مطابقة', 'shop.noneSub': 'جرّبوا إزالة أحد الفلاتر — أو اسألونا عبر واتساب، قد نتمكن من المساعدة.',
  'shop.loadMore': 'عرض المزيد', 'shop.showing': 'عرض {a} من {b}',
  'shop.removeFilter': 'إزالة الفلتر',
  'tag.best': 'الأكثر مبيعاً', 'tag.new': 'وصل حديثاً',
  'sort.featured': 'مميّز', 'sort.rating': 'الأعلى تقييماً', 'sort.newest': 'الأحدث', 'sort.az': 'حسب الاسم',
});

const PAGE = 9;
const SORTS = ['featured', 'rating', 'newest', 'az'];
const TAGS = ['best', 'new'];
const RATINGS = [4.8, 4.5];
const DEFAULTS = () => ({ q: '', cat: '', ing: [], concern: '', tag: '', rating: 0, sort: 'featured', cols: 3 });
let S = DEFAULTS();
let limit = PAGE;

/* ---------- URL <-> state ---------- */
function readURL() {
  const u = new URLSearchParams(location.search);
  const s = DEFAULTS();
  s.q = (u.get('q') || '').slice(0, 80);
  if (catOf(u.get('cat'))) s.cat = u.get('cat');
  s.ing = (u.get('ing') || u.get('brand') || '').split(',').filter(i => ingOf(i));
  if (concernOf(u.get('concern'))) s.concern = u.get('concern');
  const tag = u.get('tag') || u.get('deal');
  if (TAGS.includes(tag)) s.tag = tag;
  if (RATINGS.includes(Number(u.get('rating')))) s.rating = Number(u.get('rating'));
  if (SORTS.includes(u.get('sort'))) s.sort = u.get('sort');
  if ([2, 3, 4].includes(Number(u.get('cols')))) s.cols = Number(u.get('cols'));
  S = s;
}
function writeURL() {
  const u = new URLSearchParams();
  if (S.q) u.set('q', S.q);
  if (S.cat) u.set('cat', S.cat);
  if (S.ing.length) u.set('ing', S.ing.join(','));
  if (S.concern) u.set('concern', S.concern);
  if (S.tag) u.set('tag', S.tag);
  if (S.rating) u.set('rating', S.rating);
  if (S.sort !== 'featured') u.set('sort', S.sort);
  if (S.cols !== 3) u.set('cols', S.cols);
  const qs = u.toString().replace(/%2C/g, ',');
  history.replaceState(null, '', qs ? '?' + qs : location.pathname);
}

/* ---------- filtering ---------- */
function haystack(p) {
  return [p.name.en, p.name.ar, p.desc.en, p.desc.ar, catOf(p.cat).en, catOf(p.cat).ar,
    ...(p.benefits || []).flatMap(b => [b.en, b.ar]),
    ...p.ings.flatMap(i => [ingOf(i).en, ingOf(i).ar])].join(' ').toLowerCase();
}
const optionMatch = {
  cat: (p, v) => !v || p.cat === v,
  ing: (p, v) => p.ings.includes(v),
  concern: (p, v) => !v || (p.concern || []).includes(v) || (v !== 'all' && (p.concern || []).includes('all')),
  tag: (p, v) => !v || (v === 'best' ? !!p.best : !!p.isNew),
  rating: (p, v) => !Number(v) || (p.rating || 0) >= Number(v),
};
function matches(p, skip) {
  if (skip !== 'q' && S.q) {
    const hay = haystack(p);
    if (!S.q.toLowerCase().split(/\s+/).filter(Boolean).every(w => hay.includes(w))) return false;
  }
  if (skip !== 'cat' && !optionMatch.cat(p, S.cat)) return false;
  if (skip !== 'ing' && S.ing.length && !S.ing.some(i => p.ings.includes(i))) return false;
  if (skip !== 'concern' && !optionMatch.concern(p, S.concern)) return false;
  if (skip !== 'tag' && !optionMatch.tag(p, S.tag)) return false;
  if (skip !== 'rating' && !optionMatch.rating(p, S.rating)) return false;
  return true;
}
const score = p => (p.featured ? 2 : 0) + (p.best ? 1 : 0);
const SORT_FN = {
  featured: (a, b) => (score(b) - score(a)) || (PRODUCTS.indexOf(a) - PRODUCTS.indexOf(b)),
  rating: (a, b) => ((b.rating || 0) - (a.rating || 0)) || ((b.reviews || 0) - (a.reviews || 0)),
  newest: (a, b) => b.added - a.added,
  az: (a, b) => L(a.name).localeCompare(L(b.name), LANG),
};
const results = () => PRODUCTS.filter(p => matches(p)).sort(SORT_FN[S.sort]);

/* ---------- static controls (rebuilt on language change) ---------- */
function opt(type, name, value, label, extra = '') {
  return `<label class="opt" data-opt="${name}:${value}">
    <input type="${type}" name="${name}" value="${value}">
    <span class="box">${ICONS.check}</span>${extra}<span>${esc(label)}</span>
    <span class="count" data-count="${name}:${value}"></span>
  </label>`;
}
function renderControls() {
  document.getElementById('searchIcon').innerHTML = ICONS.search;
  document.getElementById('sortIcon').innerHTML = ICONS.chevD;
  document.getElementById('closeFilters').innerHTML = ICONS.close;
  document.getElementById('openFilters').innerHTML = `${ICONS.filter}<span>${t('shop.filters')}</span>`;

  document.getElementById('catPills').innerHTML =
    [`<button class="pill" data-cat="">${t('shop.all')}</button>`]
      .concat(activeCategories().map(c => `<button class="pill" data-cat="${c.id}">${esc(L(c))}</button>`)).join('');

  document.getElementById('fCat').innerHTML = opt('radio', 'cat', '', t('shop.all')) +
    activeCategories().map(c => opt('radio', 'cat', c.id, L(c))).join('');
  document.getElementById('fIng').innerHTML = INGREDIENTS.filter(i => PRODUCTS.some(p => p.ings.includes(i.id))).map(i =>
    opt('checkbox', 'ing', i.id, L(i), `<span class="swatch" style="--c:${i.color}"></span>`)).join('');
  document.getElementById('fConcern').innerHTML = opt('radio', 'concern', '', t('shop.all')) +
    CONCERNS.map(c => opt('radio', 'concern', c.id, L(c))).join('');
  document.getElementById('fTag').innerHTML = opt('radio', 'tag', '', t('shop.all')) +
    TAGS.map(k => opt('radio', 'tag', k, t('tag.' + k))).join('');
  document.getElementById('fRating').innerHTML = opt('radio', 'rating', '0', t('shop.ratingAny')) +
    RATINGS.map(r => opt('radio', 'rating', String(r), t('shop.ratingMin', { n: num(r) + '★' }))).join('');

  const has = {
    fIng: PRODUCTS.some(p => p.ings.length),
    fConcern: PRODUCTS.some(p => p.concern && p.concern.length),
    fTag: PRODUCTS.some(p => p.best || p.isNew),
    fRating: PRODUCTS.some(p => p.rating),
  };
  for (const id in has) document.getElementById(id).closest('.fgroup').hidden = !has[id];

  const sort = document.getElementById('sort');
  sort.innerHTML = SORTS.filter(k => k !== 'rating' || has.fRating).map(k => `<option value="${k}">${t('sort.' + k)}</option>`).join('');
  document.getElementById('density').innerHTML = [2, 3, 4].map(n =>
    `<button data-cols="${n}" aria-label="${n}" aria-pressed="false">${ICONS['grid' + n]}</button>`).join('');
}

/* reflect state onto controls */
function syncControls() {
  const q = document.getElementById('q');
  if (q.value !== S.q) q.value = S.q;
  document.querySelectorAll('#filters input[name]').forEach(inp => {
    const n = inp.name, v = inp.value;
    if (n === 'ing') inp.checked = S.ing.includes(v);
    else if (n === 'rating') inp.checked = Number(v) === S.rating;
    else inp.checked = (S[n] || '') === v;
  });
  document.getElementById('sort').value = S.sort;
  document.querySelectorAll('#density [data-cols]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.cols) === S.cols)));
  document.querySelectorAll('#catPills [data-cat]').forEach(b => b.classList.toggle('active', b.dataset.cat === S.cat));
  const title = document.getElementById('shopTitle');
  title.textContent = S.cat ? L(catOf(S.cat)) : t('shop.title');
}

function updateCounts() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const [name, value] = el.dataset.count.split(':');
    const n = PRODUCTS.filter(p => matches(p, name) && optionMatch[name](p, value)).length;
    el.textContent = num(n);
    const input = el.parentElement.querySelector('input');
    el.parentElement.classList.toggle('disabled', n === 0 && !input.checked);
  });
}

/* ---------- results ---------- */
function chipList() {
  const c = [];
  if (S.q) c.push(['q', '', `“${S.q}”`]);
  if (S.cat) c.push(['cat', '', L(catOf(S.cat))]);
  S.ing.forEach(i => c.push(['ing', i, L(ingOf(i))]));
  if (S.concern) c.push(['concern', '', L(concernOf(S.concern))]);
  if (S.tag) c.push(['tag', '', t('tag.' + S.tag)]);
  if (S.rating) c.push(['rating', '', t('shop.ratingMin', { n: num(S.rating) + '★' })]);
  return c;
}

function renderResults() {
  const list = results();
  const n = list.length;
  document.getElementById('resultCount').innerHTML = n === 1 ? t('shop.result1') : t('shop.results', { n: num(n) });
  document.getElementById('applyFilters').textContent = t('shop.show', { n: num(n) });

  const chips = chipList();
  document.getElementById('chips').innerHTML = chips.length
    ? chips.map(([k, v, label]) => `<span class="chip">${esc(label)}<button data-chip="${k}" data-v="${v}" aria-label="${t('shop.removeFilter')}: ${esc(label)}">${ICONS.close}</button></span>`).join('')
      + `<button class="clear" data-clear-all>${t('shop.clear')}</button>`
    : '';

  const grid = document.getElementById('results');
  grid.style.setProperty('--cols', S.cols);
  const more = document.getElementById('loadMore');
  if (!n) {
    grid.innerHTML = `<div class="empty" style="grid-column:1/-1">
      <div class="empty-icon">${ICONS.search}</div>
      <h3>${t('shop.none')}</h3>
      <p>${t('shop.noneSub')}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
        <button class="btn btn-primary" data-clear-all>${t('shop.clear')}</button>
        <a class="btn btn-wa" href="${waLink(t('wa.greet'))}" target="_blank" rel="noopener">${ICONS.wa}WhatsApp</a>
      </div>
    </div>`;
    more.innerHTML = '';
    return;
  }
  const shown = Math.min(limit, n);
  grid.innerHTML = list.slice(0, shown).map(productCard).join('');
  more.innerHTML = `
    <small>${t('shop.showing', { a: num(shown), b: num(n) })}</small>
    <div class="progress"><span style="width:${(shown / n) * 100}%"></span></div>
    ${shown < n ? `<button class="btn btn-outline" id="moreBtn">${t('shop.loadMore')}</button>` : ''}`;
}

function update(opts = {}) {
  if (!opts.keepLimit) limit = PAGE;
  writeURL();
  syncControls();
  updateCounts();
  renderResults();
}

window.renderPage = function () {
  renderControls();
  update({ keepLimit: true });
};

/* ---------- events ---------- */
readURL();

document.addEventListener('change', e => {
  const el = e.target;
  if (el.id === 'sort') { S.sort = el.value; update(); return; }
  if (!el.closest('#filters') || !el.name) return;
  switch (el.name) {
    case 'ing': S.ing = [...document.querySelectorAll('#filters input[name="ing"]:checked')].map(i => i.value); break;
    case 'rating': S.rating = Number(el.value); break;
    default: S[el.name] = el.value;
  }
  update();
});

let qTimer;
document.addEventListener('input', e => {
  if (e.target.id !== 'q') return;
  clearTimeout(qTimer);
  qTimer = setTimeout(() => { S.q = e.target.value.trim().slice(0, 80); update(); }, 180);
});

document.addEventListener('click', e => {
  const pill = e.target.closest('[data-cat]');
  if (pill) { S.cat = pill.dataset.cat; update(); return; }
  const chip = e.target.closest('[data-chip]');
  if (chip) {
    const k = chip.dataset.chip;
    if (k === 'ing') S.ing = S.ing.filter(i => i !== chip.dataset.v);
    else S[k] = DEFAULTS()[k];
    update();
    return;
  }
  if (e.target.closest('[data-clear-all], #clearFilters')) {
    const keep = { sort: S.sort, cols: S.cols };
    S = Object.assign(DEFAULTS(), keep);
    update();
    return;
  }
  const d = e.target.closest('[data-cols]');
  if (d) { S.cols = Number(d.dataset.cols); update({ keepLimit: true }); return; }
  if (e.target.closest('#moreBtn')) {
    const before = limit;
    limit += PAGE;
    renderResults();
    document.querySelectorAll('#results .card')[before]?.querySelector('.card-media')?.focus({ preventScroll: true });
    return;
  }
  const filters = document.getElementById('filters');
  if (e.target.closest('#openFilters')) { filters.classList.add('open'); lockScroll(); return; }
  if (e.target.closest('#closeFilters, #applyFilters')) { filters.classList.remove('open'); lockScroll(); }
});
