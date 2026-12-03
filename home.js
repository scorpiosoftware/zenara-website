/* =========================================================
   Zenara — landing page (index.html)
   ========================================================= */
'use strict';

Object.assign(I18N.en, {
  'hero.eyebrow': '100% Natural · From Lebanon',
  'hero.title': 'Gentle, natural care <em>made with love</em>',
  'hero.sub': 'Natural products made with love for your daily beauty care — from the heart of Lebanon to your home.',
  'hero.cta': 'Shop the collection', 'hero.cta2': 'How ordering works',
  'hero.p1': '100% natural', 'hero.p2': 'Made with love', 'hero.p3': 'Delivery across Lebanon',
  'carousel.prev': 'Previous', 'carousel.next': 'Next',
  'featured.eyebrow': 'Our favourites', 'featured.title': 'Featured products',
  'trend.eyebrow': 'Trending now', 'trend.title': 'What everyone’s loving',
  'trend.best': 'Best sellers', 'trend.new': 'New arrivals',
  'ing.eyebrow': 'From nature', 'ing.title': 'Shop by key ingredient', 'ing.sub': 'Find the right serum for what your skin needs.',
  'ing.count': '{n} products', 'ing.count1': '1 product',
  'gift.eyebrow': 'The perfect gift', 'gift.add': 'Add set to bag', 'gift.order': 'Order this set', 'gift.inside': 'Inside the box',
  'cat.eyebrow': 'Categories', 'cat.title': 'Find what your skin needs',
  'preview.eyebrow': 'The shop', 'preview.title': 'All our products', 'preview.all': 'View all products',
  'how.eyebrow': 'Simple & personal', 'how.title': 'How ordering works',
  'how.sub': 'There are no prices or online payments on this site — we confirm everything with you personally on WhatsApp.',
  'how.s1t': 'Fill your bag', 'how.s1': 'Browse the shop and add the products you love. No account needed.',
  'how.s2t': 'Send on WhatsApp', 'how.s2': 'Add your name and area — your order message is written for you. Just press send.',
  'how.s3t': 'We confirm & deliver', 'how.s3': 'We reply with the total and delivery time, then bring your order to your door.',
  'how.cta': 'Start your order',
  'story.eyebrow': 'Our story', 'story.title': 'From the heart of Lebanon to your home',
  'story.p1': 'Zenara | زينارا makes 100% natural products, made with love for your daily beauty care.',
  'story.p2': 'From lip balms to toners and face serums, every product is made to help you reveal your natural glow — from the heart of Lebanon to your home.',
  'story.k1': '100%', 'story.v1': 'Natural ingredients',
  'story.k2': 'With love', 'story.v2': 'For your daily beauty care',
  'story.k3': 'Lebanon', 'story.v3': 'From Lebanon to your home',
  'reviews.eyebrow': 'Kind words', 'reviews.title': 'What our customers say', 'reviews.on': 'on',
  'faq.eyebrow': 'Questions', 'faq.title': 'Frequently asked',
  'faq.q1': 'Why are there no prices on the website?',
  'faq.a1': 'We confirm the latest price, availability and delivery fee with you personally on WhatsApp before anything is sent.',
  'faq.q2': 'How do I place an order?',
  'faq.a2': 'Add products to your bag, tap “Continue”, fill in your name, phone and area, then tap “Send order on WhatsApp”. Your message is prepared automatically — just press send.',
  'faq.q3': 'Do you deliver everywhere in Lebanon?',
  'faq.a3': 'Yes, we deliver across Lebanon. Delivery time and fee depend on your area and are confirmed with your order.',
  'faq.q4': 'Are your products really 100% natural?',
  'faq.a4': 'Yes — Zenara products are 100% natural. If you have allergies or very sensitive skin, message us on WhatsApp before ordering and we’ll help you choose.',
  'faq.q5': 'Which product is right for my skin?',
  'faq.a5': 'Message us on WhatsApp and tell us about your skin — we’re happy to help you choose the right product.',
  'contact.title': 'Get in touch', 'contact.sub': 'Questions about a product or your order? We’re happy to help.',
  'contact.wa': 'WhatsApp', 'contact.ig': 'Instagram', 'contact.callSub': 'Call or text',
});

Object.assign(I18N.ar, {
  'hero.eyebrow': 'طبيعي 100% · من لبنان',
  'hero.title': 'عناية طبيعية لطيفة <em>صُنعت بحب</em>',
  'hero.sub': 'منتجات طبيعية صُنعت بحب لعناية يومية بجمالك — من قلب لبنان إلى منزلك.',
  'hero.cta': 'تسوّق المجموعة', 'hero.cta2': 'كيف يتم الطلب',
  'hero.p1': 'طبيعي 100%', 'hero.p2': 'صُنعت بحب', 'hero.p3': 'توصيل إلى كل لبنان',
  'carousel.prev': 'السابق', 'carousel.next': 'التالي',
  'featured.eyebrow': 'مختاراتنا', 'featured.title': 'منتجات مميّزة',
  'trend.eyebrow': 'الأكثر رواجاً', 'trend.title': 'ما يحبّه الجميع',
  'trend.best': 'الأكثر مبيعاً', 'trend.new': 'وصل حديثاً',
  'ing.eyebrow': 'من الطبيعة', 'ing.title': 'تسوّق حسب المكوّن الأساسي', 'ing.sub': 'اختاروا السيروم المناسب لما تحتاجه بشرتكم.',
  'ing.count': '{n} منتجات', 'ing.count1': 'منتج واحد',
  'gift.eyebrow': 'الهدية المثالية', 'gift.add': 'أضف المجموعة إلى السلة', 'gift.order': 'اطلب هذه المجموعة', 'gift.inside': 'داخل العلبة',
  'cat.eyebrow': 'الفئات', 'cat.title': 'اكتشفوا ما تحتاجه بشرتكم',
  'preview.eyebrow': 'المتجر', 'preview.title': 'كل منتجاتنا', 'preview.all': 'عرض كل المنتجات',
  'how.eyebrow': 'بسيط وشخصي', 'how.title': 'كيف يتم الطلب',
  'how.sub': 'لا توجد أسعار أو دفع إلكتروني على الموقع — نؤكد كل التفاصيل معكم شخصياً عبر واتساب.',
  'how.s1t': 'املأوا السلة', 'how.s1': 'تصفّحوا المتجر وأضيفوا المنتجات التي تحبّونها. لا حاجة لإنشاء حساب.',
  'how.s2t': 'أرسلوا عبر واتساب', 'how.s2': 'أضيفوا الاسم والمنطقة — رسالة الطلب تُكتب تلقائياً. فقط اضغطوا إرسال.',
  'how.s3t': 'نؤكّد ونوصّل', 'how.s3': 'نرد عليكم بالمجموع وموعد التوصيل، ثم نوصل الطلب إلى باب منزلكم.',
  'how.cta': 'ابدأوا طلبكم',
  'story.eyebrow': 'قصتنا', 'story.title': 'من قلب لبنان إلى منزلك',
  'story.p1': 'زينارا | Zenara تقدّم منتجات طبيعية 100%، صُنعت بحب لعناية يومية بجمالك.',
  'story.p2': 'من مرطّبات الشفاه إلى التونر وسيرومات الوجه، كل منتج مصنوع ليساعدك على إظهار إشراقتك الطبيعية — من قلب لبنان إلى منزلك.',
  'story.k1': '100%', 'story.v1': 'مكوّنات طبيعية',
  'story.k2': 'بحب', 'story.v2': 'لعناية يومية بجمالك',
  'story.k3': 'لبنان', 'story.v3': 'من لبنان إلى منزلك',
  'reviews.eyebrow': 'كلمات لطيفة', 'reviews.title': 'ماذا يقول عملاؤنا', 'reviews.on': 'عن',
  'faq.eyebrow': 'أسئلة', 'faq.title': 'الأسئلة الشائعة',
  'faq.q1': 'لماذا لا توجد أسعار على الموقع؟',
  'faq.a1': 'نؤكد معكم السعر الحالي والتوفّر وكلفة التوصيل شخصياً عبر واتساب قبل إرسال أي طلب.',
  'faq.q2': 'كيف أطلب؟',
  'faq.a2': 'أضيفوا المنتجات إلى السلة، اضغطوا «متابعة»، املأوا الاسم والهاتف والمنطقة، ثم اضغطوا «أرسل الطلب عبر واتساب». تُكتب الرسالة تلقائياً — فقط اضغطوا إرسال.',
  'faq.q3': 'هل توصلون إلى كل المناطق في لبنان؟',
  'faq.a3': 'نعم، نوصل إلى كل لبنان. يعتمد وقت التوصيل وكلفته على المنطقة ويتم تأكيدهما مع الطلب.',
  'faq.q4': 'هل منتجاتكم طبيعية 100% فعلاً؟',
  'faq.a4': 'نعم — منتجات زينارا طبيعية 100%. إن كان لديكم حساسية أو بشرة حساسة جداً، راسلونا عبر واتساب قبل الطلب وسنساعدكم في الاختيار.',
  'faq.q5': 'ما المنتج المناسب لبشرتي؟',
  'faq.a5': 'راسلونا عبر واتساب وأخبرونا عن بشرتكم — يسعدنا مساعدتكم في اختيار المنتج المناسب.',
  'contact.title': 'تواصلوا معنا', 'contact.sub': 'لديكم سؤال عن منتج أو عن طلبكم؟ يسعدنا مساعدتكم.',
  'contact.wa': 'واتساب', 'contact.ig': 'إنستغرام', 'contact.callSub': 'اتصال أو رسالة',
});

/* Customer reviews — add real ones here ({ name, town: {en, ar}, product: '<id>', text: {en, ar} }).
   The section stays hidden while this list is empty. */
const REVIEWS = [];

let trendTab = 'best';

function renderHero() {
  const pts = [['leaf', 'hero.p1'], ['hand', 'hero.p2'], ['truck', 'hero.p3']];
  document.getElementById('heroPoints').innerHTML = pts.map(([i, k]) => `<li>${ICONS[i]}${t(k)}</li>`).join('');
  document.getElementById('heroArt').innerHTML = `
    <div class="hero-circle"></div>
    ${productArt(byId('vitamin-c-serum'), 'a1')}
    ${productArt(byId('lip-balm-pink'), 'a2')}
    ${productArt(byId('whitening-toner'), 'a3')}
    <div class="hero-badge"><img src="zenara-logo.jpg" alt=""></div>`;
}

function renderFeatured() {
  document.getElementById('featuredTrack').innerHTML = PRODUCTS.filter(p => p.featured)
    .sort((a, b) => !!b.image - !!a.image) // products with real photos first
    .map(productCard).join('');
  document.getElementById('featPrev').innerHTML = `<span class="flip-rtl" style="display:grid">${ICONS.chevL}</span>`;
  document.getElementById('featNext').innerHTML = `<span class="flip-rtl" style="display:grid">${ICONS.chevR}</span>`;
}

const TREND = {
  best: () => PRODUCTS.filter(p => p.best),
  new: () => PRODUCTS.filter(p => p.isNew).sort((a, b) => b.added - a.added),
};
function renderTrending() {
  const tabs = [['best', 'trend.best'], ['new', 'trend.new']].filter(([k]) => TREND[k]().length);
  document.getElementById('trending').hidden = !tabs.length;
  if (!tabs.length) return;
  if (!tabs.some(([k]) => k === trendTab)) trendTab = tabs[0][0];
  document.getElementById('trendTabs').innerHTML = tabs.map(([k, label]) =>
    `<button class="tab" role="tab" data-tab="${k}" aria-selected="${k === trendTab}">${t(label)}<span class="tab-count">${num(TREND[k]().length)}</span></button>`
  ).join('');
  const grid = document.getElementById('trendGrid');
  grid.innerHTML = TREND[trendTab]().slice(0, 8).map(productCard).join('');
  grid.classList.remove('fade-in'); void grid.offsetWidth; grid.classList.add('fade-in');
}

function renderIngredients() {
  const used = INGREDIENTS.filter(i => PRODUCTS.some(p => p.ings.includes(i.id)));
  document.getElementById('ingredients').hidden = !used.length;
  document.getElementById('ingGrid').innerHTML = used.map(i => {
    const n = PRODUCTS.filter(p => p.ings.includes(i.id)).length;
    return `<a class="ing" href="shop.html?ing=${i.id}">
      <span class="ing-dot${isLight(i.color) ? ' light' : ''}" style="--c:${i.color}">${ICONS.leaf}</span>
      <strong>${esc(L(i))}</strong>
      <small>${n === 1 ? t('ing.count1') : t('ing.count', { n: num(n) })}</small>
    </a>`;
  }).join('');
}

function renderGift() {
  const p = PRODUCTS.find(x => x.cat === 'sets' && x.includes);
  document.getElementById('gift').hidden = !p;
  if (!p) return;
  document.getElementById('giftFeature').innerHTML = `
    <div class="gift-media">${productArt(p)}</div>
    <div class="gift-body">
      <p class="eyebrow">${t('gift.eyebrow')}</p>
      <h2>${esc(L(p.name))}</h2>
      <p>${esc(L(p.desc))}</p>
      <p class="eyebrow" style="margin:6px 0 0">${t('gift.inside')}</p>
      <ul class="gift-list">
        ${p.includes.map(id => { const x = byId(id); return `<li>${productArt(x)}<span>${esc(L(x.name))}</span></li>`; }).join('')}
      </ul>
      <div class="gift-ctas">
        <button class="btn btn-primary" data-action="add" data-id="${p.id}">${ICONS.bag}<span>${t('gift.add')}</span></button>
        <button class="btn btn-outline" data-action="view" data-id="${p.id}">${t('gift.order')}</button>
      </div>
    </div>`;
}

function renderCategories() {
  document.getElementById('catGrid').innerHTML = activeCategories().map(c => {
    const items = PRODUCTS.filter(p => p.cat === c.id);
    const rep = items.find(p => p.image) || items[0];
    return `<a class="cat" href="shop.html?cat=${c.id}">
      ${productArt(rep)}
      <span><strong>${esc(L(c))}</strong><small>${items.length === 1 ? t('ing.count1') : t('ing.count', { n: num(items.length) })}</small></span>
    </a>`;
  }).join('');
  // products not already in the featured carousel
  const preview = PRODUCTS.filter(p => !p.featured).sort((a, b) => b.added - a.added).slice(0, 8);
  const grid = document.getElementById('previewGrid');
  grid.hidden = !preview.length;
  document.getElementById('previewHead').hidden = !preview.length;
  grid.innerHTML = preview.map(productCard).join('');
}

function renderSteps() {
  const steps = [['bag', 'how.s1t', 'how.s1'], ['wa', 'how.s2t', 'how.s2'], ['truck', 'how.s3t', 'how.s3']];
  document.getElementById('steps').innerHTML = steps.map(([i, h, p]) =>
    `<div class="step"><div class="step-num">${ICONS[i]}</div><h3>${t(h)}</h3><p>${t(p)}</p></div>`).join('');
}

function renderStory() {
  // a high-resolution product photo (the logo file is only 150×150, too small to show large)
  const p = byId('loban-serum') || PRODUCTS.find(x => x.image);
  document.getElementById('storyVisual').innerHTML = `
    ${p && p.image ? `<img class="story-photo" src="${esc(p.image)}" alt="${esc(L(p.name))}">` : ''}
    <span class="story-badge"><img src="zenara-logo.jpg" alt="Zenara Beauty Care" width="88" height="88"></span>`;
}

function renderReviews() {
  document.getElementById('reviewGrid').innerHTML = REVIEWS.map(r => {
    const p = byId(r.product);
    return `<figure class="review" style="margin:0">
      <span class="stars" aria-label="5/5">${ICONS.star.repeat(5)}</span>
      <blockquote>“${esc(L(r.text))}”</blockquote>
      <footer>
        <span class="avatar">${esc(r.name[0])}</span>
        <span><strong>${esc(r.name)}</strong> · <span class="muted">${esc(L(r.town))}</span>
          <small>${t('reviews.on')} <button data-action="view" data-id="${p.id}" style="color:var(--olive);text-decoration:underline">${esc(L(p.name))}</button></small></span>
      </footer>
    </figure>`;
  }).join('');
}

function renderFaq() {
  document.getElementById('faqList').innerHTML = [1, 2, 3, 4, 5].map(n => `
    <details${n === 1 ? ' open' : ''}>
      <summary>${t('faq.q' + n)}<span class="plus">${ICONS.plus}</span></summary>
      <p>${t('faq.a' + n)}</p>
    </details>`).join('');
  document.getElementById('contactLinks').innerHTML = `
    <a class="contact-link" href="${waLink(t('wa.greet'))}" target="_blank" rel="noopener">
      <span class="ci wa">${ICONS.wa}</span><span><strong>${t('contact.wa')}</strong><small>${CONFIG.phoneDisplay}</small></span></a>
    <a class="contact-link" href="${CONFIG.instagram}" target="_blank" rel="noopener">
      <span class="ci">${ICONS.ig}</span><span><strong>${t('contact.ig')}</strong><small>${CONFIG.instagramHandle}</small></span></a>
    <a class="contact-link" href="tel:${CONFIG.phoneTel}">
      <span class="ci">${ICONS.phone}</span><span><strong>${t('contact.call')}</strong><small>${CONFIG.phoneDisplay}</small></span></a>`;
}

function renderReviewsSection() {
  document.getElementById('reviews').hidden = !REVIEWS.length;
  if (REVIEWS.length) renderReviews();
}

window.renderPage = function () {
  renderHero();
  renderFeatured();
  renderTrending();
  renderIngredients();
  renderGift();
  renderCategories();
  renderSteps();
  renderStory();
  renderReviewsSection();
  renderFaq();
};

/* page-only interactions */
document.addEventListener('click', e => {
  const tab = e.target.closest('[data-tab]');
  if (tab) { trendTab = tab.dataset.tab; renderTrending(); document.querySelector(`[data-tab="${trendTab}"]`)?.focus(); return; }
  const nav = e.target.closest('#featPrev, #featNext');
  if (nav) {
    const track = document.getElementById('featuredTrack');
    const card = track.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 24 : track.clientWidth;
    const dir = (nav.id === 'featNext' ? 1 : -1) * (document.documentElement.dir === 'rtl' ? -1 : 1);
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  }
});
