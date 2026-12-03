/* =========================================================
   Zenara | زينارا — shared data & UI (used by every page)
   Edit the WhatsApp number and products at the top of this file.
   ========================================================= */
'use strict';

/* ---------- settings ---------- */
const CONFIG = {
  whatsapp: '96170623272',          // international format, no "+" or spaces
  phoneDisplay: '+961 70 623 272',
  phoneTel: '+96170623272',
  instagram: 'https://www.instagram.com/zenara.lb/',
  instagramHandle: '@zenara.lb',
  defaultLang: 'en',                // 'en' or 'ar'
};

/* ---------- catalogue ---------- */
const CATEGORIES = [
  { id: 'soap', en: 'Natural Soaps', ar: 'صابون طبيعي' },
  { id: 'face', en: 'Face Care', ar: 'العناية بالوجه' },
  { id: 'body', en: 'Body Care', ar: 'العناية بالجسم' },
  { id: 'hair', en: 'Hair Care', ar: 'العناية بالشعر' },
  { id: 'oils', en: 'Pure Oils', ar: 'زيوت طبيعية' },
  { id: 'lips', en: 'Lip Care', ar: 'العناية بالشفاه' },
  { id: 'sets', en: 'Gift Sets', ar: 'مجموعات الهدايا' },
];

const INGREDIENTS = [
  { id: 'frankincense', en: 'Frankincense (Loban)', ar: 'لبان الذكر', color: '#dcb767' },
  { id: 'hyaluronic', en: 'Hyaluronic Acid', ar: 'حمض الهيالورونيك', color: '#a9c4cf' },
  { id: 'vitaminc', en: 'Vitamin C', ar: 'فيتامين سي', color: '#e8902e' },
  { id: 'salicylic', en: 'Salicylic Acid', ar: 'حمض الساليسيليك', color: '#9fb08a' },
];

const CONCERNS = [
  { id: 'dry', en: 'Dry skin', ar: 'البشرة الجافة' },
  { id: 'oily', en: 'Oily skin', ar: 'البشرة الدهنية' },
  { id: 'sensitive', en: 'Sensitive skin', ar: 'البشرة الحساسة' },
  { id: 'all', en: 'All skin types', ar: 'جميع أنواع البشرة' },
];

/*  Real Zenara products. Title, tagline (desc), benefits and closing line are taken word for word
    from each product's Instagram poster (images/p-N.jpg). Arabic versions are translations — check them.
    Optional fields: rating/reviews (stars), best / isNew (badges), concern[] (skin types),
    includes[] (sets), image (photo; falls back to the drawn `art`).
*/
const PRODUCTS = [
  {
    id: 'lip-balm', image: 'images/p-1.jpg', cat: 'lips', ings: [],
    // text from Zenara's Instagram caption for this product
    name: { en: 'Red Lip Balm', ar: 'مرطّب الشفاه الأحمر' },
    desc: { en: 'Because beautiful lips deserve everyday care! 💋', ar: 'لأن الشفاه الجميلة تستحق عناية يومية! 💋' },
    benefits: [
      { en: 'Helps moisturize and soften lips.', ar: 'يساعد على ترطيب الشفاه وتنعيمها.' },
      { en: 'Adds a lovely red tint.', ar: 'يضيف لمسة حمراء جميلة.' },
      { en: 'Gives your lips a fresh, natural-looking touch.', ar: 'يمنح شفاهك لمسة منعشة بمظهر طبيعي.' },
    ],
    closing: { en: 'A little color, a lot of confidence! ✨', ar: 'قليل من اللون، كثير من الثقة! ✨' },
    featured: true, added: 1,
    art: { shape: 'tube', color: '#b8332c' },
  },
  {
    id: 'lip-balm-pink', image: 'images/p-2.jpg', cat: 'lips', ings: [],
    // text from Zenara's Instagram caption for this product
    name: { en: 'Pink Lip Balm', ar: 'مرطّب الشفاه الزهري' },
    desc: { en: 'Soft, moisturized lips with a beautiful pink touch! ✨', ar: 'شفاه ناعمة ومرطّبة بلمسة زهرية جميلة! ✨' },
    benefits: [
      { en: 'Helps moisturize and soften lips.', ar: 'يساعد على ترطيب الشفاه وتنعيمها.' },
      { en: 'Adds a lovely pink tint.', ar: 'يضيف لمسة زهرية جميلة.' },
      { en: 'Perfect for everyday lip care.', ar: 'مثالي للعناية اليومية بالشفاه.' },
    ],
    closing: { en: 'Your lips, your color, your ZENARA!', ar: 'شفاهك، لونك، زينارا الخاص بك!' },
    featured: true, added: 2,
    art: { shape: 'tube', color: '#d8406f' },
  },
  {
    id: 'whitening-toner', image: 'images/p-3.jpg', cat: 'face', ings: [],
    // text from Zenara's Instagram caption for this product
    name: { en: 'Whitening Toner', ar: 'تونر التفتيح' },
    desc: { en: 'A refreshing step in your skincare routine to help:', ar: 'خطوة منعشة في روتين العناية ببشرتك تساعد على:' },
    benefits: [
      { en: 'Brighten the appearance of your skin', ar: 'إضفاء مظهر أكثر إشراقاً على بشرتك' },
      { en: 'Improve the look of uneven skin tone', ar: 'تحسين مظهر لون البشرة غير الموحّد' },
      { en: 'Refresh and revitalize your skin', ar: 'إنعاش بشرتك وتجديد حيويتها' },
      { en: 'Leave your skin feeling fresh', ar: 'ترك بشرتك بإحساس منعش' },
    ],
    closing: { en: 'Your daily touch of glow! ✨', ar: 'لمستك اليومية من الإشراقة! ✨' },
    featured: true, added: 3,
    art: { shape: 'bottle', color: '#ecd9a0', cap: '#b48a3c' },
  },
  {
    id: 'loban-serum', image: 'images/p-4.jpg', cat: 'face', ings: ['frankincense'],
    // description + closing from Zenara's Instagram caption; benefits from the product poster
    name: { en: 'Loban Alzakar Serum', ar: 'سيروم لبان الذكر' },
    desc: {
      en: '🌿 Nature meets skincare! A touch of nature in your skincare routine. Give your skin a moment of care and pampering with our Loban Alzakar Serum. 🤍',
      ar: '🌿 الطبيعة تلتقي بالعناية بالبشرة! لمسة من الطبيعة في روتين العناية ببشرتك. امنحي بشرتك لحظة من العناية والدلال مع سيروم لبان الذكر. 🤍',
    },
    benefits: [
      { en: 'Deep Hydration', ar: 'ترطيب عميق' },
      { en: 'Soothes & Calms Skin', ar: 'يلطّف ويهدّئ البشرة' },
      { en: 'Supports Skin Barrier', ar: 'يدعم حاجز البشرة' },
      { en: 'Natural Glow', ar: 'إشراقة طبيعية' },
    ],
    closing: { en: 'Your beauty, your ritual, your ZENARA.', ar: 'جمالك، طقوسك، زينارا الخاص بك.' },
    featured: true, added: 4,
    art: { shape: 'dropper', color: '#e6d08a' },
  },
  {
    id: 'hyaluronic-serum', image: 'images/p-5.jpg', cat: 'face', ings: ['hyaluronic'],
    // text from Zenara's Instagram caption for this product
    name: { en: 'Hyaluronic Acid Serum', ar: 'سيروم حمض الهيالورونيك' },
    desc: {
      en: '💧 Give your skin the hydration it deserves! Your daily hydration essential to help:',
      ar: '💧 امنحي بشرتك الترطيب الذي تستحقه! أساس الترطيب اليومي الذي يساعد على:',
    },
    benefits: [
      { en: 'Boost skin hydration', ar: 'تعزيز ترطيب البشرة' },
      { en: 'Improve skin plumpness', ar: 'تحسين امتلاء البشرة' },
      { en: 'Support smoother-looking skin', ar: 'دعم بشرة بمظهر أنعم' },
      { en: 'Enhance your natural glow', ar: 'تعزيز إشراقتك الطبيعية' },
    ],
    closing: { en: 'Because hydrated skin is happy skin! 🤍', ar: 'لأن البشرة المرطّبة بشرة سعيدة! 🤍' },
    featured: true, added: 5,
    art: { shape: 'bottle', color: '#dfe7e4', cap: '#b48a3c' },
  },
  {
    id: 'vitamin-c-serum', image: 'images/p-6.jpg', cat: 'face', ings: ['vitaminc'],
    // text from Zenara's Instagram caption for this product
    name: { en: 'Vitamin C Serum', ar: 'سيروم فيتامين سي' },
    desc: {
      en: '🍊 A little Vitamin C, a lot of glow! Your skincare glow essential!',
      ar: '🍊 قليل من فيتامين سي، كثير من الإشراقة! أساس الإشراقة في روتين العناية ببشرتك!',
    },
    benefits: [
      { en: 'Helps brighten the appearance of skin', ar: 'يساعد على إضفاء مظهر أكثر إشراقاً على البشرة' },
      { en: 'Supports a more even-looking skin tone', ar: 'يدعم لون بشرة بمظهر أكثر توحّداً' },
      { en: 'Provides antioxidant care', ar: 'يوفّر عناية مضادة للأكسدة' },
      { en: 'Helps improve skin radiance', ar: 'يساعد على تحسين إشراقة البشرة' },
    ],
    closing: { en: 'Let your natural glow shine! 💛', ar: 'دعي إشراقتك الطبيعية تتألق! 💛' },
    featured: true, added: 6,
    art: { shape: 'dropper', color: '#7a3e1c' },
  },
  {
    id: 'salicylic-serum', image: 'images/p-7.jpg', cat: 'face', ings: ['salicylic'],
    // text from Zenara's Instagram caption for this product
    name: { en: 'Salicylic Acid Serum', ar: 'سيروم حمض الساليسيليك' },
    desc: {
      en: '✨ Clear pores. Fresh glow. Healthy-looking skin. Your new skincare essential, designed to help:',
      ar: '✨ مسام نقية. إشراقة منعشة. بشرة بمظهر صحي. أساس جديد في روتين العناية ببشرتك، مصمّم ليساعد على:',
    },
    benefits: [
      { en: 'Unclog pores', ar: 'فتح المسام المسدودة' },
      { en: 'Control excess oil', ar: 'التحكّم بالدهون الزائدة' },
      { en: 'Reduce the appearance of blackheads', ar: 'تقليل ظهور الرؤوس السوداء' },
      { en: 'Improve skin texture', ar: 'تحسين ملمس البشرة' },
    ],
    closing: {
      en: 'Give your skin the care it deserves. 🌿 Your Skin. Your Care. Your ZENARA.',
      ar: 'امنحي بشرتك العناية التي تستحقها. 🌿 بشرتك. عنايتك. زينارا الخاص بك.',
    },
    featured: true, added: 7,
    art: { shape: 'bottle', color: '#ece3b8', cap: '#b48a3c' },
  },
];

/* ---------- translations ---------- */
const I18N = {
  en: {
    'meta.home': 'Zenara | زينارا — 100% Natural Beauty Care from Lebanon',
    'meta.shop': 'Shop — Zenara | زينارا',
    announce: '🌿 100% natural · Order easily on WhatsApp · Delivery across Lebanon',
    'nav.home': 'Home', 'nav.shop': 'Shop', 'nav.story': 'Our story', 'nav.how': 'How to order', 'nav.contact': 'Contact',
    'header.bag': 'Open order bag', 'header.menu': 'Menu', 'header.wa': 'Chat on WhatsApp',
    'lang.switch': 'العربية',

    'bag.title': 'Your bag', 'bag.items': '{n} items', 'bag.item': '1 item',
    'bag.empty': 'Your bag is empty',
    'bag.emptySub': 'Add your favourite natural products, then send your order to us on WhatsApp.',
    'bag.browse': 'Browse products',
    'bag.note': 'No prices online — we’ll confirm your total and delivery with you on WhatsApp.',
    'bag.pieces': 'Total pieces', 'bag.continue': 'Continue', 'bag.clear': 'Clear bag', 'bag.remove': 'Remove',
    'bag.inc': 'Increase quantity', 'bag.dec': 'Decrease quantity',
    'form.title': 'Delivery details', 'form.name': 'Full name', 'form.phone': 'Phone number',
    'form.area': 'Area / city', 'form.areaPh': 'e.g. Beirut, Jounieh, Tripoli…',
    'form.address': 'Address', 'form.addressPh': 'Street, building, floor (optional)',
    'form.notes': 'Notes', 'form.notesPh': 'Gift wrapping, best time to deliver… (optional)',
    'form.summary': 'Your order', 'form.back': 'Back', 'form.send': 'Send order on WhatsApp',
    'form.required': 'Please add your name, phone number and area.',
    'sent.title': 'Almost done!',
    'sent.sub': 'Your order is written in WhatsApp — just press send. We’ll reply with the total and delivery time.',
    'sent.reopen': 'Open WhatsApp again', 'sent.new': 'Start a new order', 'sent.keep': 'Keep my bag',

    'card.add': 'Add to bag', 'card.added': 'Added ✓', 'card.view': 'Quick view',
    'badge.best': 'Best seller', 'badge.new': 'New',
    'qv.ingredient': 'Key ingredient', 'qv.ingredients': 'Key ingredients', 'qv.suits': 'Suits', 'qv.includes': 'In the set',
    'qv.reviews': '{n} reviews', 'qv.orderNow': 'Order now on WhatsApp', 'qv.close': 'Close',
    'toast.added': '{name} added to your bag', 'toast.view': 'View bag', 'toast.cleared': 'Bag cleared',

    'footer.tag': '100% natural products made with love for your daily beauty care.',
    'footer.from': 'From the heart of Lebanon to your home 🇱🇧',
    'footer.shop': 'Shop', 'footer.help': 'Help', 'footer.follow': 'Get in touch',
    'footer.all': 'All products', 'footer.rights': 'All rights reserved.',
    'footer.noPrices': 'Prices are confirmed on WhatsApp.',
    'contact.call': 'Call us',

    'wa.greet': 'Hello Zenara 🌸 I have a question.',
    'msg.intro': 'Hello Zenara 🌸 I’d like to order:',
    'msg.pieces': 'Total pieces: {n}',
    'msg.name': 'Name', 'msg.phone': 'Phone', 'msg.area': 'Area', 'msg.address': 'Address', 'msg.notes': 'Notes',
    'msg.outro': 'Please confirm the total and delivery time. Thank you!',
  },
  ar: {
    'meta.home': 'زينارا | Zenara — منتجات عناية طبيعية 100% من لبنان',
    'meta.shop': 'المتجر — زينارا | Zenara',
    announce: '🌿 طبيعي 100% · اطلبوا بسهولة عبر واتساب · توصيل إلى كل لبنان',
    'nav.home': 'الرئيسية', 'nav.shop': 'المتجر', 'nav.story': 'قصتنا', 'nav.how': 'كيف تطلبون', 'nav.contact': 'تواصل معنا',
    'header.bag': 'فتح سلة الطلب', 'header.menu': 'القائمة', 'header.wa': 'تواصل عبر واتساب',
    'lang.switch': 'English',

    'bag.title': 'سلّتك', 'bag.items': '{n} منتجات', 'bag.item': 'منتج واحد',
    'bag.empty': 'سلّتك فارغة',
    'bag.emptySub': 'أضيفوا منتجاتكم الطبيعية المفضّلة، ثم أرسلوا الطلب عبر واتساب.',
    'bag.browse': 'تصفّح المنتجات',
    'bag.note': 'لا أسعار على الموقع — سنؤكد لكم المجموع والتوصيل عبر واتساب.',
    'bag.pieces': 'عدد القطع', 'bag.continue': 'متابعة', 'bag.clear': 'إفراغ السلة', 'bag.remove': 'إزالة',
    'bag.inc': 'زيادة الكمية', 'bag.dec': 'تقليل الكمية',
    'form.title': 'معلومات التوصيل', 'form.name': 'الاسم الكامل', 'form.phone': 'رقم الهاتف',
    'form.area': 'المنطقة / المدينة', 'form.areaPh': 'مثلاً: بيروت، جونية، طرابلس…',
    'form.address': 'العنوان', 'form.addressPh': 'الشارع، المبنى، الطابق (اختياري)',
    'form.notes': 'ملاحظات', 'form.notesPh': 'تغليف هدية، أفضل وقت للتوصيل… (اختياري)',
    'form.summary': 'طلبك', 'form.back': 'رجوع', 'form.send': 'أرسل الطلب عبر واتساب',
    'form.required': 'يرجى إدخال الاسم ورقم الهاتف والمنطقة.',
    'sent.title': 'تقريباً انتهينا!',
    'sent.sub': 'طلبك مكتوب في واتساب — فقط اضغطوا إرسال. سنرد عليكم بالمجموع وموعد التوصيل.',
    'sent.reopen': 'افتح واتساب مجدداً', 'sent.new': 'ابدأ طلباً جديداً', 'sent.keep': 'احتفظ بالسلة',

    'card.add': 'أضف إلى السلة', 'card.added': 'تمت الإضافة ✓', 'card.view': 'نظرة سريعة',
    'badge.best': 'الأكثر مبيعاً', 'badge.new': 'جديد',
    'qv.ingredient': 'المكوّن الأساسي', 'qv.ingredients': 'المكوّنات الأساسية', 'qv.suits': 'مناسب لـ', 'qv.includes': 'محتوى المجموعة',
    'qv.reviews': '{n} تقييم', 'qv.orderNow': 'اطلب الآن عبر واتساب', 'qv.close': 'إغلاق',
    'toast.added': 'تمت إضافة {name} إلى السلة', 'toast.view': 'عرض السلة', 'toast.cleared': 'تم إفراغ السلة',

    'footer.tag': 'منتجات طبيعية 100% صُنعت بحب لعناية يومية بجمالك.',
    'footer.from': 'من قلب لبنان إلى منزلك 🇱🇧',
    'footer.shop': 'تسوّق', 'footer.help': 'مساعدة', 'footer.follow': 'تواصل معنا',
    'footer.all': 'كل المنتجات', 'footer.rights': 'جميع الحقوق محفوظة.',
    'footer.noPrices': 'يتم تأكيد الأسعار عبر واتساب.',
    'contact.call': 'اتصلوا بنا',

    'wa.greet': 'مرحباً زينارا 🌸 لدي استفسار.',
    'msg.intro': 'مرحباً زينارا 🌸 أودّ طلب:',
    'msg.pieces': 'عدد القطع: {n}',
    'msg.name': 'الاسم', 'msg.phone': 'الهاتف', 'msg.area': 'المنطقة', 'msg.address': 'العنوان', 'msg.notes': 'ملاحظات',
    'msg.outro': 'الرجاء تأكيد المجموع وموعد التوصيل. شكراً!',
  },
};

/* ---------- storage (safe) ---------- */
const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); }
    catch { return fallback; }
  },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ } },
};

/* ---------- language ---------- */
// ?lang=ar or ?lang=en in the URL overrides the saved choice (handy for sharing links)
const URL_LANG = new URLSearchParams(location.search).get('lang');
let LANG = (URL_LANG || store.get('zenara_lang', CONFIG.defaultLang)) === 'ar' ? 'ar' : 'en';

function t(key, vars) {
  let s = (I18N[LANG] && I18N[LANG][key]) ?? I18N.en[key] ?? key;
  if (vars) for (const k in vars) s = s.replaceAll('{' + k + '}', vars[k]);
  return s;
}
const L = obj => (obj ? obj[LANG] ?? obj.en : '');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = n => (LANG === 'ar' ? Number(n).toLocaleString('ar-LB') : String(n));

const byId = id => PRODUCTS.find(p => p.id === id);
const activeCategories = () => CATEGORIES.filter(c => PRODUCTS.some(p => p.cat === c.id));
const catOf = id => CATEGORIES.find(c => c.id === id);
const ingOf = id => INGREDIENTS.find(i => i.id === id);
const concernOf = id => CONCERNS.find(c => c.id === id);

function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  root.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  root.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
}

function setLang(lang) {
  LANG = lang === 'ar' ? 'ar' : 'en';
  store.set('zenara_lang', LANG);
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  const page = document.body.dataset.page;
  document.title = t(page === 'shop' ? 'meta.shop' : 'meta.home');
  renderHeader();
  renderFooter();
  applyI18n();
  renderBag();
  if (qvCurrent) renderQuickView();
  if (typeof window.renderPage === 'function') window.renderPage();
}

/* ---------- icons ---------- */
const ICONS = {
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3Z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9L12 2.8Z"/></svg>',
  chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
  chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>',
  chevD: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-5 6-8 10-10"/></svg>',
  hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12m0-1V4.5a1.5 1.5 0 0 1 3 0V12m0-6.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.8-2.4L3 15.5a1.6 1.6 0 0 1 2.4-2l2.6 2"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
  grid2: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>',
  grid3: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="3" width="5.5" height="8" rx="1.5"/><rect x="9.25" y="3" width="5.5" height="8" rx="1.5"/><rect x="16.5" y="3" width="5.5" height="8" rx="1.5"/><rect x="2" y="13" width="5.5" height="8" rx="1.5"/><rect x="9.25" y="13" width="5.5" height="8" rx="1.5"/><rect x="16.5" y="13" width="5.5" height="8" rx="1.5"/></svg>',
  grid4: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="1.5" y="3" width="4.2" height="8" rx="1.2"/><rect x="7.1" y="3" width="4.2" height="8" rx="1.2"/><rect x="12.7" y="3" width="4.2" height="8" rx="1.2"/><rect x="18.3" y="3" width="4.2" height="8" rx="1.2"/><rect x="1.5" y="13" width="4.2" height="8" rx="1.2"/><rect x="7.1" y="13" width="4.2" height="8" rx="1.2"/><rect x="12.7" y="13" width="4.2" height="8" rx="1.2"/><rect x="18.3" y="13" width="4.2" height="8" rx="1.2"/></svg>',
};

/* ---------- product illustration (SVG) ---------- */
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = v => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
  return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => f(v).toString(16).padStart(2, '0')).join('');
}
function isLight(hex) {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.72;
}

// if an image is missing or fails to load, fall back to the drawn illustration
function artFallback(img, id) {
  const p = byId(id);
  if (!p) return;
  const cls = img.className.replace(/\b(art|photo)\b/g, '').trim();
  img.outerHTML = productArt(Object.assign({}, p, { image: null }), cls);
}

function productArt(p, cls = '') {
  if (p.image) {
    return `<img class="art photo ${cls}" src="${esc(p.image)}" alt="${esc(L(p.name))}" loading="lazy" decoding="async" onerror="artFallback(this,'${p.id}')">`;
  }
  const c = p.art.color, dk = shade(c, -0.22), lt = shade(c, 0.4);
  const cap = p.art.cap || '#2f3a1c';
  const gold = '#b48a3c', label = '#fbf7ef', ink = '#4b5a2c';
  const word = (x, y, size, fill, ls = 2.5) =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-size="${size}" font-weight="600" letter-spacing="${ls}" fill="${fill}">ZENARA</text>`;
  const hl = (x, y, h) => `<rect x="${x}" y="${y}" width="5" height="${h}" rx="2.5" fill="#fff" opacity=".28"/>`;
  let body = '';
  switch (p.art.shape) {
    case 'bar': {
      const tc = isLight(c) ? shade(c, -0.45) : lt;
      body = `
        <rect x="38" y="98" width="124" height="60" rx="16" fill="${dk}"/>
        <rect x="38" y="86" width="124" height="62" rx="16" fill="${c}"/>
        <rect x="52" y="98" width="96" height="38" rx="11" fill="none" stroke="${tc}" stroke-width="1.6" opacity=".85"/>
        ${word(100, 121, 12, tc)}
        <rect x="44" y="90" width="60" height="4" rx="2" fill="#fff" opacity=".22"/>`;
      break;
    }
    case 'bottle':
      body = `
        <rect x="85" y="34" width="30" height="22" rx="4" fill="${cap}"/>
        <rect x="90" y="54" width="20" height="16" fill="${dk}"/>
        <path d="M90 68h20v8q22 6 22 26v58q0 10-10 10h-44q-10 0-10-10v-58q0-20 22-26z" fill="${c}"/>
        <rect x="74" y="106" width="52" height="42" rx="4" fill="${label}"/>
        ${word(100, 126, 8.5, ink, 1.2)}
        <line x1="84" y1="134" x2="116" y2="134" stroke="${c}" stroke-width="2"/>
        ${hl(74, 90, 70)}`;
      break;
    case 'dropper':
      body = `
        <ellipse cx="100" cy="44" rx="11" ry="15" fill="#2f3a1c"/>
        <rect x="87" y="56" width="26" height="24" rx="3" fill="${gold}"/>
        <rect x="72" y="78" width="56" height="92" rx="13" fill="${c}"/>
        <rect x="78" y="108" width="44" height="38" rx="3" fill="${label}"/>
        ${word(100, 127, 7.5, ink, 1)}
        <line x1="86" y1="135" x2="114" y2="135" stroke="${c}" stroke-width="2"/>
        ${hl(78, 86, 60)}`;
      break;
    case 'jar':
      body = `
        <rect x="54" y="102" width="92" height="66" rx="13" fill="${c}"/>
        <rect x="50" y="82" width="100" height="26" rx="7" fill="${cap}"/>
        <rect x="50" y="101" width="100" height="5" fill="${shade(cap, -0.25)}"/>
        <rect x="66" y="118" width="68" height="36" rx="4" fill="${label}"/>
        ${word(100, 139, 10, ink)}
        ${hl(60, 112, 46)}`;
      break;
    case 'tube':
      body = `
        <rect x="82" y="46" width="36" height="52" rx="8" fill="${c}"/>
        <rect x="80" y="96" width="40" height="8" rx="2" fill="${gold}"/>
        <rect x="82" y="102" width="36" height="68" rx="8" fill="${label}" stroke="${c}" stroke-width="2"/>
        <text x="100" y="142" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-size="22" font-weight="700" fill="${c}">Z</text>
        ${hl(87, 52, 40)}`;
      break;
    case 'box':
      body = `
        <rect x="46" y="94" width="108" height="76" rx="6" fill="${c}"/>
        <rect x="40" y="80" width="120" height="24" rx="5" fill="${dk}"/>
        <rect x="94" y="80" width="12" height="90" fill="${gold}"/>
        <rect x="46" y="128" width="108" height="9" fill="${gold}" opacity=".9"/>
        <ellipse cx="87" cy="72" rx="15" ry="8" transform="rotate(-22 87 72)" fill="none" stroke="${gold}" stroke-width="6"/>
        <ellipse cx="113" cy="72" rx="15" ry="8" transform="rotate(22 113 72)" fill="none" stroke="${gold}" stroke-width="6"/>
        <circle cx="100" cy="78" r="6" fill="${gold}"/>`;
      break;
  }
  // a little olive sprig, mirrored for some products for variety
  const flip = p.id.length % 2 ? 'transform="translate(200 0) scale(-1 1)"' : '';
  const sprig = `
    <g ${flip} fill="#7c8c4a" opacity=".55">
      <path d="M26 172Q36 128 66 96" stroke="#7c8c4a" stroke-width="2" fill="none"/>
      <ellipse cx="34" cy="146" rx="10" ry="4" transform="rotate(-62 34 146)"/>
      <ellipse cx="44" cy="148" rx="10" ry="4" transform="rotate(-10 44 148)"/>
      <ellipse cx="42" cy="124" rx="10" ry="4" transform="rotate(-70 42 124)"/>
      <ellipse cx="53" cy="126" rx="10" ry="4" transform="rotate(-20 53 126)"/>
      <ellipse cx="54" cy="104" rx="9" ry="3.6" transform="rotate(-80 54 104)"/>
      <ellipse cx="64" cy="108" rx="9" ry="3.6" transform="rotate(-30 64 108)"/>
    </g>`;
  return `<svg class="art ${cls}" viewBox="0 0 200 200" role="img" aria-label="${esc(L(p.name))}">
    <circle cx="100" cy="112" r="76" fill="${c}" opacity=".13"/>
    ${sprig}
    <ellipse cx="100" cy="173" rx="58" ry="6" fill="#2f3a1c" opacity=".1"/>
    ${body}
  </svg>`;
}

/* ---------- small renderers ---------- */
function starsHTML(p) {
  if (!p.rating) return '';
  const r = LANG === 'ar' ? p.rating.toLocaleString('ar-LB', { minimumFractionDigits: 1 }) : p.rating.toFixed(1);
  return `<span class="stars">${ICONS.star}${r}</span><span>(${num(p.reviews)})</span>`;
}
function badgesHTML(p) {
  let b = '';
  if (p.best) b += `<span class="badge">${t('badge.best')}</span>`;
  if (p.isNew) b += `<span class="badge badge-new">${t('badge.new')}</span>`;
  return b ? `<span class="badges">${b}</span>` : '';
}
function productCard(p) {
  const name = esc(L(p.name));
  const ings = p.ings.map(i => L(ingOf(i))).join(' · ');
  const action = `<button class="btn btn-primary btn-block" data-action="add" data-id="${p.id}">${ICONS.bag}<span>${t('card.add')}</span></button>`;
  return `<article class="card">
    <button class="card-media" data-action="view" data-id="${p.id}" aria-label="${t('card.view')}: ${name}">
      ${productArt(p)}
      ${badgesHTML(p)}
      <span class="card-quick">${t('card.view')}</span>
    </button>
    <div class="card-body">
      <p class="card-cat">${esc(L(catOf(p.cat)))}</p>
      <h3 class="card-title"><button data-action="view" data-id="${p.id}">${name}</button></h3>
      <p class="card-ings">${esc(ings)}</p>
      ${p.rating ? `<div class="card-meta">${starsHTML(p)}</div>` : ''}
      ${action}
    </div>
  </article>`;
}

/* ---------- WhatsApp ---------- */
const waLink = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
function openWhatsApp(text) {
  const w = window.open(waLink(text), '_blank');
  if (w) w.opener = null; else location.href = waLink(text);
}

/* ---------- bag ---------- */
let bag = (store.get('zenara_bag', []) || []).filter(i => i && byId(i.id) && i.qty > 0);
let bagStep = 'list'; // list | details | sent
let lastMessage = '';
const customer = Object.assign({ name: '', phone: '', area: '', address: '', notes: '' }, store.get('zenara_customer', {}));

const bagPieces = () => bag.reduce((s, i) => s + i.qty, 0);
function saveBag() { store.set('zenara_bag', bag); updateBagCount(true); }

function addToBag(id, qty = 1, silent = false) {
  const p = byId(id);
  if (!p) return;
  const line = bag.find(i => i.id === id);
  if (line) line.qty = Math.min(99, line.qty + qty); else bag.push({ id, qty: Math.min(99, qty) });
  if (bagStep === 'sent') bagStep = 'list';
  saveBag();
  renderBag();
  if (!silent) toast(t('toast.added', { name: L(p.name) }), { label: t('toast.view'), fn: () => openBag() });
}
function setQty(id, qty) {
  const line = bag.find(i => i.id === id);
  if (!line) return;
  if (qty <= 0) bag = bag.filter(i => i.id !== id); else line.qty = Math.min(99, qty);
  saveBag();
  renderBag();
}
function clearBag() { bag = []; bagStep = 'list'; saveBag(); renderBag(); }

function updateBagCount(bump) {
  const el = document.getElementById('bagCount');
  if (!el) return;
  const n = bagPieces();
  el.textContent = n > 99 ? '99+' : num(n);
  el.classList.toggle('has', n > 0);
  if (bump && n > 0) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
}

function bagItemsLabel() { const n = bagPieces(); return n === 1 ? t('bag.item') : t('bag.items', { n: num(n) }); }

function renderBag() {
  const body = document.getElementById('bagBody'), foot = document.getElementById('bagFoot'), head = document.getElementById('bagTitle');
  if (!body) return;
  updateBagCount(false);
  if (!bag.length && bagStep !== 'sent') bagStep = 'list';
  head.innerHTML = bagStep === 'details'
    ? esc(t('form.title'))
    : `${esc(t('bag.title'))}${bag.length ? `<small>${esc(bagItemsLabel())}</small>` : ''}`;

  if (bagStep === 'sent') {
    body.innerHTML = `<div class="sent">
      <div class="sent-icon">${ICONS.wa}</div>
      <h3>${t('sent.title')}</h3>
      <p>${t('sent.sub')}</p>
      <a class="btn btn-wa" href="${waLink(lastMessage)}" target="_blank" rel="noopener">${ICONS.wa}${t('sent.reopen')}</a>
    </div>`;
    foot.innerHTML = `<div class="foot-row">
      <button class="btn btn-soft" data-action="keep-bag">${t('sent.keep')}</button>
      <button class="btn btn-primary" data-action="new-order">${t('sent.new')}</button>
    </div>`;
    return;
  }

  if (!bag.length) {
    body.innerHTML = `<div class="empty">
      <div class="empty-icon">${ICONS.bag}</div>
      <h3>${t('bag.empty')}</h3>
      <p>${t('bag.emptySub')}</p>
      <a class="btn btn-primary" href="shop.html">${t('bag.browse')}</a>
    </div>`;
    foot.innerHTML = '';
    return;
  }

  if (bagStep === 'details') {
    const f = (k, type, req, ph, tag = 'input') => `
      <div class="field" data-field="${k}">
        <label for="f-${k}">${t('form.' + k)}${req ? ' <span class="req">*</span>' : ''}</label>
        ${tag === 'textarea'
          ? `<textarea id="f-${k}" name="${k}" placeholder="${esc(ph ? t(ph) : '')}">${esc(customer[k])}</textarea>`
          : `<input id="f-${k}" name="${k}" type="${type}" value="${esc(customer[k])}" placeholder="${esc(ph ? t(ph) : '')}" ${req ? 'required' : ''} ${type === 'tel' ? 'inputmode="tel" autocomplete="tel" dir="ltr"' : ''} ${k === 'name' ? 'autocomplete="name"' : ''}>`}
      </div>`;
    body.innerHTML = `<form class="form" id="orderForm" novalidate>
      ${f('name', 'text', true)}
      ${f('phone', 'tel', true, null)}
      ${f('area', 'text', true, 'form.areaPh')}
      ${f('address', 'text', false, 'form.addressPh')}
      ${f('notes', '', false, 'form.notesPh', 'textarea')}
      <p class="form-error" id="formError" hidden>${t('form.required')}</p>
      <div>
        <label class="field" style="margin-bottom:6px"><span style="font-size:14px;font-weight:500;color:var(--olive-deep)">${t('form.summary')}</span></label>
        <ul class="mini-list">${bag.map(i => `<li><span>${esc(L(byId(i.id).name))}</span><b>× ${num(i.qty)}</b></li>`).join('')}</ul>
      </div>
      <button type="submit" hidden></button>
    </form>`;
    foot.innerHTML = `
      <div class="note">${ICONS.info}<span>${t('bag.note')}</span></div>
      <div class="foot-row">
        <button class="btn btn-soft" style="flex:0 0 auto" data-action="bag-back">${t('form.back')}</button>
        <button class="btn btn-wa" data-action="send-order">${ICONS.wa}${t('form.send')}</button>
      </div>`;
    const form = document.getElementById('orderForm');
    form.addEventListener('input', e => {
      if (e.target.name in customer) {
        customer[e.target.name] = e.target.value;
        store.set('zenara_customer', customer);
        e.target.closest('.field').classList.remove('invalid');
      }
    });
    form.addEventListener('submit', e => { e.preventDefault(); sendOrder(); });
    return;
  }

  body.innerHTML = bag.map(i => {
    const p = byId(i.id);
    return `<div class="bag-item">
      ${productArt(p)}
      <div>
        <h3><button data-action="view" data-id="${p.id}">${esc(L(p.name))}</button></h3>
        <button class="remove" data-action="remove" data-id="${p.id}">${t('bag.remove')}</button>
      </div>
      <div class="qty">
        <button data-action="dec" data-id="${p.id}" aria-label="${t('bag.dec')}">${ICONS.minus}</button>
        <span aria-live="polite">${num(i.qty)}</span>
        <button data-action="inc" data-id="${p.id}" aria-label="${t('bag.inc')}">${ICONS.plus}</button>
      </div>
    </div>`;
  }).join('');
  foot.innerHTML = `
    <div class="note">${ICONS.info}<span>${t('bag.note')}</span></div>
    <div class="bag-summary"><span>${t('bag.pieces')}</span><strong>${num(bagPieces())}</strong></div>
    <button class="btn btn-wa btn-block" data-action="checkout">${ICONS.wa}${t('bag.continue')}</button>
    <button class="btn btn-ghost" data-action="clear-bag">${t('bag.clear')}</button>`;
}

function buildMessage() {
  const lines = [t('msg.intro'), ''];
  bag.forEach((i, n) => {
    const p = byId(i.id);
    lines.push(`${n + 1}. ${L(p.name)} × ${i.qty}`);
  });
  lines.push('', t('msg.pieces', { n: bagPieces() }), '');
  lines.push(`👤 ${t('msg.name')}: ${customer.name.trim()}`);
  lines.push(`📞 ${t('msg.phone')}: ${customer.phone.trim()}`);
  lines.push(`📍 ${t('msg.area')}: ${customer.area.trim()}`);
  if (customer.address.trim()) lines.push(`🏠 ${t('msg.address')}: ${customer.address.trim()}`);
  if (customer.notes.trim()) lines.push(`📝 ${t('msg.notes')}: ${customer.notes.trim()}`);
  lines.push('', t('msg.outro'));
  return lines.join('\n');
}

function sendOrder() {
  const required = ['name', 'phone', 'area'];
  let ok = true;
  required.forEach(k => {
    const bad = !customer[k].trim() || (k === 'phone' && customer[k].replace(/\D/g, '').length < 7);
    document.querySelector(`[data-field="${k}"]`)?.classList.toggle('invalid', bad);
    if (bad) ok = false;
  });
  const err = document.getElementById('formError');
  if (err) err.hidden = ok;
  if (!ok) { document.querySelector('.field.invalid input')?.focus(); return; }
  lastMessage = buildMessage();
  openWhatsApp(lastMessage);
  bagStep = 'sent';
  renderBag();
}

/* ---------- drawer / overlay ---------- */
function lockScroll() {
  const open = document.querySelector('.drawer.open, .filters.open') || !document.getElementById('qv')?.hidden;
  document.body.classList.toggle('locked', !!open);
  document.getElementById('overlay')?.classList.toggle('show', !!document.querySelector('.drawer.open, .filters.open'));
}
function openBag(step) {
  if (step) bagStep = step;
  else if (bagStep === 'sent' && bag.length) bagStep = 'list';
  renderBag();
  const d = document.getElementById('bag');
  d.classList.add('open');
  d.setAttribute('aria-hidden', 'false');
  lockScroll();
  setTimeout(() => d.querySelector('.drawer-head .icon-btn')?.focus(), 50);
}
function closeBag() {
  const d = document.getElementById('bag');
  d.classList.remove('open');
  d.setAttribute('aria-hidden', 'true');
  if (bagStep === 'sent') bagStep = 'list';
  lockScroll();
}

/* ---------- quick view ---------- */
let qvCurrent = null, qvQty = 1, qvReturnFocus = null;
function openQuickView(id) {
  qvCurrent = id; qvQty = 1;
  qvReturnFocus = document.activeElement;
  renderQuickView();
  document.getElementById('qv').hidden = false;
  lockScroll();
  setTimeout(() => document.querySelector('#qv .modal-close')?.focus(), 30);
}
function closeQuickView() {
  document.getElementById('qv').hidden = true;
  qvCurrent = null;
  lockScroll();
  qvReturnFocus?.focus?.();
}
function renderQuickView() {
  const p = byId(qvCurrent);
  if (!p) return;
  const chips = arr => `<div class="chips">${arr.join('')}</div>`;
  const ings = chips(p.ings.map(i => `<span class="chip"><span class="swatch" style="--c:${ingOf(i).color}"></span><span>${esc(L(ingOf(i)))}</span></span>`));
  const suits = (p.concern || []).map(c => L(concernOf(c))).join(LANG === 'ar' ? '، ' : ', ');
  const includes = p.includes ? `<div><dt>${t('qv.includes')}</dt><dd>${p.includes.map(id => esc(L(byId(id).name))).join('<br>')}</dd></div>` : '';
  const actions = `<div class="qv-row">
        <div class="qty">
          <button data-action="qv-dec" aria-label="${t('bag.dec')}">${ICONS.minus}</button>
          <span aria-live="polite">${num(qvQty)}</span>
          <button data-action="qv-inc" aria-label="${t('bag.inc')}">${ICONS.plus}</button>
        </div>
        <button class="btn btn-primary" data-action="qv-add">${ICONS.bag}${t('card.add')}</button>
      </div>
      <button class="btn btn-wa btn-block" data-action="qv-order">${ICONS.wa}${t('qv.orderNow')}</button>`;
  document.getElementById('qvPanel').innerHTML = `
    <button class="icon-btn modal-close" data-action="close-qv" aria-label="${t('qv.close')}">${ICONS.close}</button>
    <div class="qv-media">${productArt(p)}${badgesHTML(p)}</div>
    <div class="qv-body">
      <p class="card-cat">${esc(L(catOf(p.cat)))}</p>
      <h2 id="qvTitle">${esc(L(p.name))}</h2>
      <div class="card-meta">${starsHTML(p).replace(`(${num(p.reviews)})`, `· ${t('qv.reviews', { n: num(p.reviews) })}`)}</div>
      <p class="qv-desc">${esc(L(p.desc))}</p>
      ${p.benefits ? `<ul class="qv-benefits">${p.benefits.map(b => `<li>${ICONS.check}<span>${esc(L(b))}</span></li>`).join('')}</ul>` : ''}
      ${p.closing ? `<p class="qv-closing">${esc(L(p.closing))}</p>` : ''}
      <dl class="qv-specs">
        ${p.ings.length ? `<div><dt>${t(p.ings.length === 1 ? 'qv.ingredient' : 'qv.ingredients')}</dt><dd>${ings}</dd></div>` : ''}
        ${p.concern && p.concern.length ? `<div><dt>${t('qv.suits')}</dt><dd>${esc(suits)}</dd></div>` : ''}
        ${includes}
      </dl>
      <div class="qv-actions">${actions}</div>
    </div>`;
}

/* ---------- toast ---------- */
function toast(text, action) {
  const box = document.getElementById('toasts');
  if (!box) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.innerHTML = `${ICONS.check}<span>${esc(text)}</span>`;
  if (action) {
    const b = document.createElement('button');
    b.textContent = action.label;
    b.addEventListener('click', () => { action.fn(); el.remove(); });
    el.appendChild(b);
  }
  box.appendChild(el);
  while (box.children.length > 2) box.firstElementChild.remove();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 260); }, 3200);
}

/* ---------- header / footer / shell ---------- */
function renderHeader() {
  const host = document.getElementById('site-header');
  if (!host) return;
  const page = document.body.dataset.page;
  const home = page === 'home' ? '' : 'index.html';
  const links = [
    ['nav.home', 'index.html', page === 'home'],
    ['nav.shop', 'shop.html', page === 'shop'],
    ['nav.how', home + '#how'],
    ['nav.story', home + '#story'],
    ['nav.contact', home + '#contact'],
  ];
  host.innerHTML = `
    <div class="announce">${t('announce')}</div>
    <header class="site-header" id="siteHeader">
      <div class="container header-inner">
        <button class="icon-btn menu-btn" data-action="menu" aria-expanded="false" aria-controls="mainNav" aria-label="${t('header.menu')}">${ICONS.menu}</button>
        <a class="logo" href="index.html" aria-label="Zenara">
          <img src="zenara-logo.jpg" alt="" width="46" height="46">
          <span><strong>ZENARA</strong><small>زينارا</small></span>
        </a>
        <nav class="main-nav" id="mainNav">
          ${links.map(([k, href, active]) => `<a href="${href}"${active ? ' class="active" aria-current="page"' : ''}>${t(k)}</a>`).join('')}
        </nav>
        <div class="header-actions">
          <button class="lang-btn" data-action="lang" lang="${LANG === 'ar' ? 'en' : 'ar'}">${t('lang.switch')}</button>
          <a class="icon-btn header-wa" href="${waLink(t('wa.greet'))}" target="_blank" rel="noopener" aria-label="${t('header.wa')}">${ICONS.wa}</a>
          <button class="icon-btn" data-action="open-bag" aria-label="${t('header.bag')}">${ICONS.bag}<span class="bag-count" id="bagCount"></span></button>
        </div>
      </div>
    </header>`;
  updateBagCount(false);
}

function renderFooter() {
  const host = document.getElementById('site-footer');
  if (!host) return;
  const year = new Date().getFullYear();
  host.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a class="logo" href="index.html"><img src="zenara-logo.jpg" alt="" width="46" height="46"><span><strong>ZENARA</strong><small>زينارا</small></span></a>
            <p>${t('footer.tag')}<br>${t('footer.from')}</p>
          </div>
          <div>
            <h4>${t('footer.shop')}</h4>
            <ul>
              <li><a href="shop.html">${t('footer.all')}</a></li>
              ${activeCategories().map(c => `<li><a href="shop.html?cat=${c.id}">${esc(L(c))}</a></li>`).join('')}
            </ul>
          </div>
          <div>
            <h4>${t('footer.help')}</h4>
            <ul>
              <li><a href="index.html#how">${t('nav.how')}</a></li>
              <li><a href="index.html#faq">FAQ</a></li>
              <li><a href="index.html#story">${t('nav.story')}</a></li>
              <li><button data-action="open-bag">${t('bag.title')}</button></li>
            </ul>
          </div>
          <div>
            <h4>${t('footer.follow')}</h4>
            <ul>
              <li><a href="${waLink(t('wa.greet'))}" target="_blank" rel="noopener">WhatsApp · <span class="ltr">${CONFIG.phoneDisplay}</span></a></li>
              <li><a href="${CONFIG.instagram}" target="_blank" rel="noopener">Instagram · <span class="ltr">${CONFIG.instagramHandle}</span></a></li>
              <li><a href="tel:${CONFIG.phoneTel}">${t('contact.call')}</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${year} Zenara | زينارا · ${t('footer.rights')}</span>
          <span>${t('footer.noPrices')}</span>
        </div>
      </div>
    </footer>
    <a class="wa-float" href="${waLink(t('wa.greet'))}" target="_blank" rel="noopener" aria-label="${t('header.wa')}">${ICONS.wa}</a>`;
}

function renderShell() {
  const shell = document.createElement('div');
  shell.innerHTML = `
    <div class="overlay" id="overlay" data-action="close-all"></div>
    <aside class="drawer" id="bag" role="dialog" aria-modal="true" aria-labelledby="bagTitle" aria-hidden="true">
      <div class="drawer-head">
        <h2 id="bagTitle"></h2>
        <button class="icon-btn" data-action="close-bag" data-i18n-aria="qv.close">${ICONS.close}</button>
      </div>
      <div class="drawer-body" id="bagBody"></div>
      <div class="drawer-foot" id="bagFoot"></div>
    </aside>
    <div class="modal" id="qv" role="dialog" aria-modal="true" aria-labelledby="qvTitle" hidden>
      <div class="modal-backdrop" data-action="close-qv"></div>
      <div class="modal-panel" id="qvPanel"></div>
    </div>
    <div class="toasts" id="toasts" aria-live="polite"></div>`;
  document.body.append(...shell.children);
}

/* ---------- global click handling ---------- */
function flashAdded(btn) {
  const span = btn.querySelector('span');
  if (!span) return;
  btn.classList.add('is-added');
  span.textContent = t('card.added');
  clearTimeout(btn._t);
  btn._t = setTimeout(() => { btn.classList.remove('is-added'); span.textContent = t('card.add'); }, 1400);
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const id = el.dataset.id;
  switch (el.dataset.action) {
    case 'add': addToBag(id, Number(el.dataset.qty || 1)); flashAdded(el); break;
    case 'view': openQuickView(id); break;
    case 'open-bag': openBag(); break;
    case 'close-bag': closeBag(); break;
    case 'close-all': closeBag(); document.querySelector('.filters.open')?.classList.remove('open'); lockScroll(); break;
    case 'inc': setQty(id, bag.find(i => i.id === id).qty + 1); break;
    case 'dec': setQty(id, bag.find(i => i.id === id).qty - 1); break;
    case 'remove': setQty(id, 0); break;
    case 'clear-bag': clearBag(); toast(t('toast.cleared')); break;
    case 'checkout': bagStep = 'details'; renderBag(); document.getElementById('f-name')?.focus(); break;
    case 'bag-back': bagStep = 'list'; renderBag(); break;
    case 'send-order': sendOrder(); break;
    case 'new-order': clearBag(); closeBag(); break;
    case 'keep-bag': bagStep = 'list'; renderBag(); break;
    case 'close-qv': closeQuickView(); break;
    case 'qv-inc': qvQty = Math.min(99, qvQty + 1); renderQuickView(); document.querySelector('[data-action="qv-inc"]')?.focus(); break;
    case 'qv-dec': qvQty = Math.max(1, qvQty - 1); renderQuickView(); document.querySelector('[data-action="qv-dec"]')?.focus(); break;
    case 'qv-add': addToBag(qvCurrent, qvQty); closeQuickView(); break;
    case 'qv-order': { const pid = qvCurrent; addToBag(pid, qvQty, true); closeQuickView(); openBag('details'); break; }
    case 'lang': setLang(LANG === 'ar' ? 'en' : 'ar'); break;
    case 'menu': {
      const nav = document.getElementById('mainNav');
      const open = nav.classList.toggle('open');
      el.setAttribute('aria-expanded', String(open));
      break;
    }
  }
});

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!document.getElementById('qv').hidden) closeQuickView();
  else if (document.querySelector('.drawer.open')) closeBag();
  else if (document.querySelector('.filters.open')) { document.querySelector('.filters.open').classList.remove('open'); lockScroll(); }
  else document.getElementById('mainNav')?.classList.remove('open');
});

// close mobile menu after following an in-page link
document.addEventListener('click', e => {
  if (e.target.closest('#mainNav a')) document.getElementById('mainNav').classList.remove('open');
});

window.addEventListener('scroll', () => {
  document.getElementById('siteHeader')?.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// keep the bag in sync across tabs
window.addEventListener('storage', e => {
  if (e.key === 'zenara_bag') { bag = store.get('zenara_bag', []); renderBag(); }
});

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderShell();
  setLang(LANG);
});
