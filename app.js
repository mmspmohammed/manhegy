// ======================== الإعدادات ========================
const CONFIG = {
  SUPABASE_URL: 'https://jrdgzgonalbxytfntset.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_SVRx0aBfBMk6jBxzqKmu5Q_ekyKOFSb',
  WHATSAPP_PHONE: '963996620345',
  FACEBOOK_URL: 'https://www.facebook.com/share/1KsAnu2C2J/',
  INSTAGRAM_URL: 'https://www.instagram.com/elorabeauty260',
  STORY_DISCOUNT: 15
};

const CONFIG_OK = !CONFIG.SUPABASE_URL.includes('YOUR-PROJECT') && !CONFIG.SUPABASE_ANON_KEY.includes('YOUR-ANON-KEY');
const sb = window.supabase && CONFIG_OK ? window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY) : null;

// ======================== التصنيفات ========================
const CATEGORIES = [
  { id: 'all',  label: 'الكل' },
  { id: 'face', label: 'البشرة والوجه' },
  { id: 'lips', label: 'الشفاه' },
  { id: 'hair', label: 'الشعر' },
  { id: 'body', label: 'الجسم' }
];
function categoryLabel(id) {
  const c = CATEGORIES.find(x => x.id === id);
  return c ? c.label : 'أخرى';
}

// ======================== طرق الدفع ========================
const PAYMENT_LABELS = {
  cash_on_delivery: 'الدفع عند الاستلام',
  sham_cash: 'شام كاش',
  liratak: 'ليرتك (قريباً)'
};

// ======================== بيانات شركة القدموس (من ملف PDF) ========================
const QADMOUS_BRANCHES = {
  'اللاذقية': [
    { name: 'المكتب الرئيسي', address: 'ساحة الأوقاف - بناء القدموس', phone: '0998769270' },
    { name: 'مكتب الكراج', address: 'كراج البولمان - دوار اليمن', phone: '0991077022 / 041361755' },
    { name: 'دوار الزراعة', address: 'بنائية الياطر - جانب بوظة أمية', phone: '0988744800' },
    { name: 'المحافظة', address: 'خلف بناء المحافظة الجديدة', phone: '0993307817 / 041233254' },
    { name: 'الرمل الشمالي', address: 'جانب نادي معلا الرياضي', phone: '0993307782' },
    { name: 'حي الصليبة', address: 'سوق التجار', phone: '0932519486' },
    { name: 'السخابة', address: 'جانب سوق الهال', phone: '0938980626' },
    { name: 'جملة', address: 'الملعب البلدي / الكراج الجديد', phone: '0993300921 / 0993300926' },
    { name: 'القرادة', address: 'دوار بيت جديد', phone: '0933520392' },
    { name: 'سقوبين', address: 'سقوبين', phone: '0988697132 / 041260091' }
  ],
  'طرطوس': [
    { name: 'المكتب الرئيسي', address: 'طرطوس - البلدية', phone: '0985077191 / 0432221100' },
    { name: 'الكراج القديم', address: 'الكورنيش الشرقي - جانب سوق الخضار', phone: '099337778 / 043314485' },
    { name: 'الشيخ سعد', address: 'أوتوستراد طرطوس - قبل كازية الشيخ سعد', phone: '0936412412' },
    { name: 'سوق الهال', address: 'سوق الهال', phone: '0939836630' },
    { name: 'المنطار', address: 'طريق طرطوس طرابلس - جانب البلدية', phone: '0993307810' },
    { name: 'بانياس', address: 'الكورنيش - جانب مديرية النقل', phone: '0988950500' },
    { name: 'صافيتا', address: 'الحارة الشرقية - أول طريق البازار مقابل سيرتيل', phone: '0993300918' },
    { name: 'الدريكيش', address: 'السوق - ساحة الجامع', phone: '0993300917' },
    { name: 'الشيخ بدر', address: 'ساحة الشيخ بدر', phone: '0993300925' },
    { name: 'مدينة القدموس', address: 'السوق - دخلة توفير البريد', phone: '0993300919' },
    { name: 'محطة الرمال الذهبية', address: 'أوتوستراد طرطوس اللاذقية - المحطة الغربية', phone: '0930974212' }
  ],
  'دمشق وريفها': [
    { name: 'الحمرا', address: 'شارع الحمرا', phone: '0988003038 / 0113320845' },
    { name: 'البرامكة', address: 'زقاق الجن - مقابل ملعب تشرين جانب وكالة مازدا', phone: '0993300904' },
    { name: 'الحريقة', address: 'بالقرب من بنك سورية والمهجر', phone: '0993307780' },
    { name: 'شارع بغداد', address: 'مقابل كازية عوض', phone: '0993300935' },
    { name: 'البحصة', address: 'جسر فكتوريا - جانب فندق القيروان', phone: '0993307798' },
    { name: 'فكتوريا', address: 'فكتوريا - مكتب النور', phone: '0997253866' },
    { name: 'المرجة', address: 'بناء الشرابي - مدخل فندق نجمة الشرق', phone: '0932416672' },
    { name: 'المزة 86', address: 'قبل ساحة عروس الجبل - جانب ملحمة الغدير', phone: '0993307815' },
    { name: 'الدحاديل', address: 'حي القدم - ساحة معامل الدفاع', phone: '0987214551' },
    { name: 'العدوي (كراج الانطلاق)', address: 'كراج الانطلاق', phone: '0114462649' },
    { name: 'جرمانا', address: 'شارع الفارس - جانب الفاميلي فود', phone: '0993307816' },
    { name: 'قدسيا', address: 'نزلة الصفصاف - جانب مدرسة غسان حمود', phone: '0992881166' },
    { name: 'أشرفية صحنايا', address: 'خلف البنك العربي', phone: '0965095515' },
    { name: 'جديدة عرطوز', address: 'البلد - امتداد شارع البلدية', phone: '0993307787' },
    { name: 'قطنا', address: 'شارع يوسف العظمة - مقابل المجمع التربوي', phone: '0937499444' },
    { name: 'ضاحية حرستا', address: 'جزيرة D3 - جانب طعمة للاتصالات', phone: '0998769268' },
    { name: 'القطيفة', address: 'شارع الثورة - خلف المالية', phone: '0992048571' },
    { name: 'النبك', address: 'الحي الغربي - شارع المشفى', phone: '0996988832' },
    { name: 'يبرود', address: 'حي الصالحية - شارع رامي مقابل المخفر', phone: '0944977799' },
    { name: 'دير عطية', address: 'الحي الجنوبي - مول القلمون', phone: '0998817750' }
  ],
  'حلب': [
    { name: 'الجميلة', address: 'ساحة سعد الله الجابري - مقابل البريد', phone: '0993300910 / 0212115500' },
    { name: 'الفرقان', address: 'خلف جامع أهل بدر - شارع صيدلية العناية', phone: '0944676555' },
    { name: 'المتحف', address: 'أول شارع بارون - أمام المتحف الوطني', phone: '0937081096' },
    { name: 'الجابرية', address: 'أمام حديقة ميسلون - عند مشفى ميسلون', phone: '0993307784' },
    { name: 'السليمانية', address: 'جانب كازية تنان - شارع حج حبيب', phone: '0954797786' },
    { name: 'الراموسة', address: 'كراج الراموسة', phone: '0993300913' }
  ],
  'حمص وحماة': [
    { name: 'حمص - الحمرا', address: '—', phone: '0312233389 / 0318899929' },
    { name: 'حمص - الحضارة', address: 'مقابل بنك بيمو قرب الإطفائية، بناء موفق كوسا', phone: '0993300924' },
    { name: 'حمص - الزهراء', address: 'شارع مكاتب السيارات، مقابل صيدلية البلسم', phone: '0998769273' },
    { name: 'حمص - الحواش', address: 'الطريق العام مقابل مطعم إربيكا', phone: '0938777831' },
    { name: 'حمص - شين', address: 'غربي دوار الكهرباء بـ 100 متر', phone: '0993307792' },
    { name: 'حماة', address: 'كراج البولمان الجديد', phone: '0993300920 / 0332241907' },
    { name: 'حماة - مصياف', address: '—', phone: '0337718777 / 0337198878' },
    { name: 'حماة - السلمية', address: 'شارع حمص جانب مشفى فرج', phone: '0993307781' },
    { name: 'حماة - سلحب', address: 'حي المشتل، كراج سلحب', phone: '0993307793' },
    { name: 'حماة - السقيلبية', address: 'الأوتوستراد العام مقابل مديرية المنطقة', phone: '0937340095' },
    { name: 'حماة - محردة', address: 'شارع صبرا، الأوتوستراد الفوقاني', phone: '0958331461' },
    { name: 'حماة - كفربهم', address: 'الشارع الرئيسي شمال كنيسة السيدة', phone: '0944545465' }
  ],
  'الجنوبية والشرقية': [
    { name: 'السويداء', address: 'شرق مبنى المحافظة، غرب دوار تشرين طريق مشفى العناية', phone: '0993307805 / 016213475' },
    { name: 'درعا (حي القصور)', address: 'المحطة جنوب البانوراما', phone: '0965095528 / 015213222' },
    { name: 'درعا (الصنمين)', address: 'الحي الجنوبي، الطريق الرئيسي', phone: '0965095534' },
    { name: 'الحسكة', address: '—', phone: '052222050 / 052229435' },
    { name: 'القامشلي', address: '—', phone: '052428055 / 052428088' }
  ]
};

const QADMOUS_WA = {
  'اللاذقية': '0991077055',
  'طرطوس': '0932414873',
  'دمشق وريفها': '0993300906 / 0993300937'
};

// ======================== بيانات احتياطية ========================
const FALLBACK_PRODUCTS = [
  { id: 'p1', name: 'غسول الوجه الرغوي', slug: 'foaming-face-cleanser', category: 'face', short_desc: 'تنظيف عميق ومظهر نقي لبشرة أكثر صحة ونعومة.', benefits: ['تنظيف عميق','مظهر نقي','ترطيب لطيف'], usage_instructions: 'بَلّي وجهك بالماء الفاتر، ضعي كمية مناسبة من الرغوة ودلكي البشرة بحركات دائرية لطيفة لمدة دقيقة، ثم اشطفي جيداً بالماء صباحاً ومساءً.', price: 600, step_number: 1, image_url: 'cleanser.jpg' },
  { id: 'p2', name: 'سيروم الهيالورونيك أسيد', slug: 'hyaluronic-acid-serum', category: 'face', short_desc: 'ترطيب عميق ونضارة لافتة دون إغلاق المسام.', benefits: ['ترطيب عميق','نضارة لافتة','تغذية'], usage_instructions: 'ضعي 3 إلى 4 قطرات على بشرة نظيفة ورطبة قليلاً بعد الغسول، ووزّعيه بلطف مع التربيت الخفيف على الوجه والرقبة حتى يمتص بالكامل.', price: 550, step_number: 2, image_url: 'serum.jpg' },
  { id: 'p3', name: 'زبدة الشيا والكافيار', slug: 'shea-caviar-butter', category: 'body', short_desc: 'تغذية وترميم للبشرة الجافة وندوب الحبوب.', benefits: ['تغذية','ترطيب عميق','نضارة'], usage_instructions: 'ضعي طبقة رقيقة على البشرة بعد امتصاص السيروم، ودلكيها بلطف حتى تتشربها البشرة؛ يُفضّل استخدامها مساءً أو على المناطق الجافة يومياً.', price: 500, step_number: 3, image_url: 'shea.jpg' },
  { id: 'p4', name: 'مرطب الشفاه', slug: 'lip-balm', category: 'lips', short_desc: 'نعومة فورية وترطيب طويل الأمد للشفاه.', benefits: ['نضارة لافتة','ترطيب عميق','تغذية'], usage_instructions: 'ضعي طبقة لطيفة على الشفاه يومياً عند الحاجة، وخاصة قبل النوم للحصول على شفاه ناعمة ومرطبة طوال اليوم.', price: 350, step_number: 4, image_url: 'lipbalm.jpg' }
];

const FALLBACK_BUNDLES = [
  {
    id: 'b1', name: 'باقة العناية بالبشرة المتكاملة', slug: 'complete-skincare-bundle',
    description: 'تشمل الباقة: غسول الوجه الرغوي + سيروم الهيالورونيك أسيد + زبدة الشيا والكافيار + مرطب الشفاه. توفير 250 ل.س.ج + خصم 15% إضافي عند مشاركة نتائجك بالستوري.',
    price: 1750, old_price: 2000, image_url: 'bundle.jpg',
    bundle_items: [
      { quantity: 1, products: { id: 'p1', name: 'غسول الوجه الرغوي', price: 600, image_url: 'cleanser.jpg' } },
      { quantity: 1, products: { id: 'p2', name: 'سيروم الهيالورونيك أسيد', price: 550, image_url: 'serum.jpg' } },
      { quantity: 1, products: { id: 'p3', name: 'زبدة الشيا والكافيار', price: 500, image_url: 'shea.jpg' } },
      { quantity: 1, products: { id: 'p4', name: 'مرطب الشفاه', price: 350, image_url: 'lipbalm.jpg' } }
    ]
  }
];

const CART_KEY = 'elora_cart_v2';
const APP = { products: [], bundles: [], cart: [] };

// ======================== أدوات ========================
function esc(s) {
  if (s == null) return '';
  return String(s).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
}
function fmtPrice(n) { return Number(n || 0).toLocaleString('ar-SY') + ' ل.س.ج'; }
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2600);
}
function imgFallback(img) {
  img.onerror = null;
  img.style.display = 'none';
  const parent = img.parentElement;
  if (parent && !parent.querySelector('.img-fallback-icon')) {
    const span = document.createElement('span');
    span.className = 'img-fallback-icon';
    span.style.cssText = 'font-size:2.4rem;opacity:.55;';
    span.textContent = '🌿';
    parent.appendChild(span);
  }
}

// ======================== تحميل البيانات ========================
async function loadAppData() {
  if (!sb) {
    APP.products = FALLBACK_PRODUCTS;
    APP.bundles = FALLBACK_BUNDLES;
    return;
  }
  const [pRes, bRes] = await Promise.all([
    sb.from('products').select('*').eq('is_active', true).order('step_number', { ascending: true, nullsFirst: false }),
    sb.from('bundles').select('*, bundle_items(quantity, products(id, name, price, image_url))').eq('is_active', true).order('price', { ascending: false })
  ]);
  APP.products = (pRes.data && pRes.data.length) ? pRes.data : FALLBACK_PRODUCTS;
  APP.bundles = (bRes.data && bRes.data.length) ? bRes.data : FALLBACK_BUNDLES;
}

// ======================== الهيكل المشترك ========================
function injectSharedLayout(activePage) {
  const year = new Date().getFullYear();
  const navItems = [
    { id: 'home',     href: 'index.html',    icon: '🏠', label: 'الرئيسية' },
    { id: 'products', href: 'products.html', icon: '🧴', label: 'المنتجات' },
    { id: 'offers',   href: 'offers.html',   icon: '🎁', label: 'العروض' },
    { id: 'routine',  href: 'routine.html',  icon: '🌿', label: 'روتين العناية' },
    { id: 'track',    href: 'track.html',    icon: '📦', label: 'تتبع الطلب' },
    { id: 'track',    href: 'track.html',    icon: '📦', label: 'تتبع الطلب' },
    { id: 'contact',  href: 'contact.html',  icon: '💬', label: 'تواصل معنا' }
  ];

  const topbarSlot = document.getElementById('topbar-slot');
  if (topbarSlot) {
    topbarSlot.innerHTML = `
      <header class="topbar">
        <div class="topbar-right">
          <button class="icon-btn" id="menu-btn" aria-label="القائمة الجانبية">
            <svg viewBox="0 0 24 24"><path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"/></svg>
          </button>
          <button class="icon-btn" id="notif-btn" aria-label="الإشعارات">
            <svg viewBox="0 0 24 24"><path d="M12 22a2.2 2.2 0 0 0 2.2-2.2h-4.4A2.2 2.2 0 0 0 12 22zm7-6v-5a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1l-2-2z"/></svg>
            <span class="notif-dot" id="notif-dot"></span>
          </button>
        </div>
        <a class="brand-wrap" href="index.html">
          <h1>ELORA</h1>
          <span>Skin &amp; Hair Care • Natural Beauty</span>
        </a>
        <div>
          <button class="icon-btn" id="cart-btn" aria-label="سلة المشتريات">
            <svg viewBox="0 0 24 24"><path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7.2 14h9.5c.8 0 1.5-.5 1.7-1.2l1.9-6.8H5.2L4.1 3H1v2h1.8l2.2 8.4c-.4.5-.6 1.1-.6 1.8 0 1.4 1.1 2.5 2.5 2.5h11v-2H7.2c-.4 0-.7-.3-.7-.7 0-.1 0-.3.1-.4.1.2.3.4.6.4z"/></svg>
            <span class="cart-badge" id="cart-count-badge">0</span>
          </button>
        </div>
      </header>
    `;
  }

  const notifSlot = document.getElementById('notif-slot');
  if (notifSlot) {
    notifSlot.innerHTML = `
      <div class="notif-panel" id="notif-panel">
        <div class="notif-head">
          <span>🔔 الإشعارات والعروض</span>
          <button style="background:none;border:none;color:var(--green-dark);cursor:pointer;font-size:1.1rem" onclick="closeNotif()">✕</button>
        </div>
        <div class="notif-item">
          <div class="notif-icon">🎁</div>
          <div><strong>باقة العناية المتكاملة</strong><span>4 منتجات بسعر 1750 ل.س.ج بدلاً من 2000 (توفير 250 ل.س.ج).</span></div>
        </div>
        <div class="notif-item">
          <div class="notif-icon">%</div>
          <div><strong>خصم 15% للستوري</strong><span>وثّقي نتائجك وشاركيها بالستوري وأرسلي الصور لحسابنا لتحصلي على خصم 15% على طلبك القادم.</span></div>
        </div>
        <div class="notif-item">
          <div class="notif-icon">✨</div>
          <div><strong>عرض مستمر على كل طلب</strong><span>تغليف هدية فاخر + استشارة عناية مجانية مع كل طلب.</span></div>
        </div>
      </div>
    `;
  }

  const sidebarSlot = document.getElementById('sidebar-slot');
  if (sidebarSlot) {
    sidebarSlot.innerHTML = `
      <div class="sidebar-overlay" id="sidebar-overlay"></div>
      <aside class="sidebar" id="sidebar">
        <div class="sidebar-head">
          <div><h2>ELORA</h2><p>القائمة الرئيسية</p></div>
          <button class="sidebar-close" id="sidebar-close">✕</button>
        </div>
        <nav class="sidebar-nav">
          ${navItems.map(it => `
            <a class="sidebar-link ${activePage === it.id ? 'active' : ''}" href="${it.href}">
              <span class="s-icon">${it.icon}</span> ${it.label}
            </a>
          `).join('')}
        </nav>
        <div class="sidebar-footer">Natural Beauty • Lasting Care</div>
      </aside>
    `;
  }

  const cartSlot = document.getElementById('cart-slot');
  if (cartSlot) {
    cartSlot.innerHTML = `
      <div class="drawer-overlay" id="drawer-overlay"></div>
      <aside class="cart-drawer" id="cart-drawer">
        <div class="cart-head">
          <h3>🛒 سلة المشتريات</h3>
          <button class="cart-close" id="cart-close">✕</button>
        </div>
        <div class="cart-items" id="cart-items"></div>
        <div class="cart-footer">
          <div class="cart-total-row"><span>الإجمالي</span><span id="cart-total">0 ل.س.ج</span></div>
          <button class="btn btn-green" onclick="openCheckout()">إتمام الطلب</button>
        </div>
      </aside>
    `;
  }

  const floatSlot = document.getElementById('float-slot');
  if (floatSlot) {
    floatSlot.innerHTML = `
      <a class="fb-float" href="${CONFIG.FACEBOOK_URL}" target="_blank" rel="noopener" aria-label="فيسبوك ELORA" title="تابعينا على فيسبوك">
        <svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12z"/></svg>
      </a>
      <a class="wa-float" href="https://wa.me/${CONFIG.WHATSAPP_PHONE}" target="_blank" rel="noopener" aria-label="واتساب ELORA" title="اطلبي عبر واتساب">
        <svg viewBox="0 0 24 24"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.1 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.23-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88z"/></svg>
      </a>
    `;
  }

  const footerSlot = document.getElementById('footer-slot');
  if (footerSlot) {
    footerSlot.innerHTML = `
      <footer>
        <h4>ELORA Beauty</h4>
        <p>Natural Beauty • Lasting Care</p>
        <div class="social-row">
          <a class="btn-fb" href="${CONFIG.FACEBOOK_URL}" target="_blank" rel="noopener" aria-label="فيسبوك" style="width:46px;height:46px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:#fff;"><svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12z"/></svg></a>
          <a class="btn-insta" href="${CONFIG.INSTAGRAM_URL}" target="_blank" rel="noopener" aria-label="إنستغرام" style="width:46px;height:46px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:#fff;"><svg viewBox="0 0 24 24" width="24" height="24"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/></svg></a>
          <a class="btn-wa" href="${'https://wa.me/' + CONFIG.WHATSAPP_PHONE}" target="_blank" rel="noopener" aria-label="واتساب" style="width:46px;height:46px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:#fff;"><svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.400.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.200s.9 2.500 1.100 2.700c.1.2 1.800 2.800 4.500 3.900 1.700.7 2.300.8 3.100.6.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.5-.3z"/></svg></a>
        </div>
        <p style="font-size:.78rem;color:#9ec3a2;">© ${year} ELORA Beauty — جميع الحقوق محفوظة</p>
        <div class="dev-credit">تم إنشاؤه • Created by Mohammed 🌊</div>
      </footer>
    `;
  }

  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const openSb = () => { sidebar?.classList.add('open'); overlay?.classList.add('open'); };
  const closeSb = () => { sidebar?.classList.remove('open'); overlay?.classList.remove('open'); };
  document.getElementById('menu-btn')?.addEventListener('click', openSb);
  document.getElementById('sidebar-close')?.addEventListener('click', closeSb);
  overlay?.addEventListener('click', closeSb);

  const notifPanel = document.getElementById('notif-panel');
  const notifDot = document.getElementById('notif-dot');
  document.getElementById('notif-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    notifPanel?.classList.toggle('open');
    if (notifDot) notifDot.style.display = 'none';
  });
  document.addEventListener('click', (e) => {
    if (notifPanel && !notifPanel.contains(e.target) && !e.target.closest('#notif-btn')) notifPanel.classList.remove('open');
  });

  const cartDrawer = document.getElementById('cart-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const openCart = () => { cartDrawer?.classList.add('open'); drawerOverlay?.classList.add('open'); };
  const closeCart = () => { cartDrawer?.classList.remove('open'); drawerOverlay?.classList.remove('open'); };
  document.getElementById('cart-btn')?.addEventListener('click', openCart);
  document.getElementById('cart-close')?.addEventListener('click', closeCart);
  drawerOverlay?.addEventListener('click', closeCart);
}

function closeNotif() { document.getElementById('notif-panel')?.classList.remove('open'); }

// ======================== السلة ========================
function loadCart() {
  try { APP.cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch { APP.cart = []; }
  updateCartUI();
}
function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(APP.cart));
  updateCartUI();
}
function addProductToCart(id) {
  const p = APP.products.find(x => x.id === id);
  if (!p) return;
  const key = `product:${p.id}`;
  const ex = APP.cart.find(c => c.key === key);
  if (ex) ex.quantity += 1;
  else APP.cart.push({ key, type: 'product', id: p.id, name: p.name, price: Number(p.price), image_url: p.image_url || '', quantity: 1 });
  saveCart();
  showToast(`تمت إضافة "${p.name}" إلى السلة`);
}
function addBundleToCart(id) {
  const b = APP.bundles.find(x => x.id === id);
  if (!b) return;
  const key = `bundle:${b.id}`;
  const ex = APP.cart.find(c => c.key === key);
  if (ex) ex.quantity += 1;
  else APP.cart.push({ key, type: 'bundle', id: b.id, name: b.name, price: Number(b.price), image_url: b.image_url || '', quantity: 1 });
  saveCart();
  showToast(`تمت إضافة "${b.name}" إلى السلة`);
  document.getElementById('cart-drawer')?.classList.add('open');
  document.getElementById('drawer-overlay')?.classList.add('open');
}
function changeQty(key, delta) {
  const it = APP.cart.find(c => c.key === key);
  if (!it) return;
  it.quantity += delta;
  if (it.quantity <= 0) APP.cart = APP.cart.filter(c => c.key !== key);
  saveCart();
}
function removeFromCart(key) { APP.cart = APP.cart.filter(c => c.key !== key); saveCart(); }
function cartTotal() { return APP.cart.reduce((s, c) => s + c.price * c.quantity, 0); }

function updateCartUI() {
  const count = APP.cart.reduce((s, c) => s + c.quantity, 0);
  const badge = document.getElementById('cart-count-badge');
  if (badge) badge.textContent = count;
  const totalEl = document.getElementById('cart-total');
  if (totalEl) totalEl.textContent = fmtPrice(cartTotal());
  const box = document.getElementById('cart-items');
  if (!box) return;
  if (APP.cart.length === 0) {
    box.innerHTML = '<div class="cart-empty">سلة المشتريات فارغة حالياً 🌿<br><small>أضيفي منتجاً أو الباقة للبدء</small></div>';
    return;
  }
  box.innerHTML = APP.cart.map(item => `
    <div class="cart-item">
      ${item.image_url ? `<img src="${esc(item.image_url)}" alt="" onerror="imgFallback(this)">` : `<div style="width:56px;height:56px;border-radius:10px;background:var(--green-soft);display:flex;align-items:center;justify-content:center;font-size:1.4rem;">${item.type==='bundle'?'🎁':'🧴'}</div>`}
      <div class="cart-item-info">
        <h5>${esc(item.name)}</h5>
        <small>${fmtPrice(item.price)}</small>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty('${item.key}',-1)">−</button>
          <span style="font-weight:700;font-size:.9rem;">${item.quantity}</span>
          <button class="qty-btn" onclick="changeQty('${item.key}',1)">+</button>
          <button class="remove-btn" onclick="removeFromCart('${item.key}')" style="margin-inline-start:auto;">حذف</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ======================== إتمام الطلب ========================
function openCheckout() {
  if (APP.cart.length === 0) { showToast('السلة فارغة! أضيفي منتجاً أولاً'); return; }
  document.getElementById('cart-drawer')?.classList.remove('open');
  document.getElementById('drawer-overlay')?.classList.remove('open');

  const govOptions = Object.keys(QADMOUS_BRANCHES)
    .map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join('');

  document.getElementById('modal-root').innerHTML = `
    <div class="modal-backdrop" onclick="if(event.target.classList.contains('modal-backdrop')) closeCheckout()">
      <div class="modal-box">
        <h3>📝 إتمام الطلب</h3>
        <form onsubmit="submitOrder(event)">
          <label>الاسم الكامل *
            <input id="c-name" required placeholder="مثال: سارة أحمد">
          </label>
          <label>رقم الهاتف *
            <input id="c-phone" required type="tel" placeholder="09xxxxxxxx">
          </label>

          <label>شركة الشحن *
            <select id="shipping-company" required onchange="onShippingCompanyChange()">
              <option value="">— اختاري شركة الشحن —</option>
              <option value="مسارات">شركة مسارات</option>
              <option value="القدموس">شركة القدموس</option>
            </select>
          </label>

          <!-- حقول مسارات -->
          <div id="masarat-fields" style="display:none;flex-direction:column;gap:11px;">
            <label>المدينة / المحافظة
              <input id="c-city" placeholder="دمشق / حلب / ...">
            </label>
            <label>العنوان التفصيلي
              <textarea id="c-address" rows="2" placeholder="الحي، الشارع، أقرب علامة"></textarea>
            </label>
          </div>

          <!-- حقول القدموس -->
          <div id="qadmous-fields" style="display:none;flex-direction:column;gap:11px;">
            <label>المحافظة *
              <select id="qadmous-gov" onchange="onQadmousGovChange()">
                <option value="">— اختاري المحافظة —</option>
                ${govOptions}
              </select>
            </label>
            <label>الفرع *
              <select id="qadmous-branch" onchange="onQadmousBranchChange()">
                <option value="">— اختاري الفرع —</option>
              </select>
            </label>
            <div id="qadmous-branch-details"
                 style="display:none;background:var(--green-soft);border:1px solid #cfe5d4;border-radius:12px;padding:12px;font-size:.86rem;line-height:1.8;"></div>
          </div>

          <div>
            <div style="font-size:.88rem;font-weight:600;color:#3b4b3f;margin-bottom:6px;">طريقة الدفع *</div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              <label style="flex-direction:row;align-items:center;gap:8px;font-weight:600;background:#f7fbf8;border:1px solid var(--border);border-radius:10px;padding:8px 10px;cursor:pointer;">
                <input type="radio" name="payment" value="cash_on_delivery" checked> الدفع عند الاستلام
              </label>
              <label style="flex-direction:row;align-items:center;gap:8px;font-weight:600;background:#f7fbf8;border:1px solid var(--border);border-radius:10px;padding:8px 10px;cursor:pointer;">
                <input type="radio" name="payment" value="sham_cash"> شام كاش
              </label>
              <label style="flex-direction:row;align-items:center;gap:8px;font-weight:600;background:#f2f2f2;border:1px solid #e0e0e0;border-radius:10px;padding:8px 10px;opacity:.6;cursor:not-allowed;">
                <input type="radio" name="payment" value="liratak" disabled> ليرتك <small style="color:#888;font-weight:400;">(قريباً)</small>
              </label>
            </div>
          </div>

          <label>ملاحظات إضافية
            <input id="c-notes" placeholder="اختياري">
          </label>

          <div style="background:var(--green-soft);padding:10px 12px;border-radius:10px;font-weight:700;color:var(--green-dark);display:flex;justify-content:space-between;">
            <span>الإجمالي</span><span>${fmtPrice(cartTotal())}</span>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-cancel" onclick="closeCheckout()">إلغاء</button>
            <button type="submit" class="btn btn-green" id="submit-order-btn">تأكيد الطلب</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

function closeCheckout() { document.getElementById('modal-root').innerHTML = ''; }

function onShippingCompanyChange() {
  const val = document.getElementById('shipping-company')?.value;
  const m = document.getElementById('masarat-fields');
  const q = document.getElementById('qadmous-fields');
  if (m) m.style.display = val === 'مسارات' ? 'flex' : 'none';
  if (q) q.style.display = val === 'القدموس' ? 'flex' : 'none';
}

function onQadmousGovChange() {
  const gov = document.getElementById('qadmous-gov')?.value;
  const branchSel = document.getElementById('qadmous-branch');
  const details = document.getElementById('qadmous-branch-details');
  if (!branchSel) return;
  if (details) details.style.display = 'none';
  if (!gov) {
    branchSel.innerHTML = '<option value="">— اختاري الفرع —</option>';
    return;
  }
  const list = QADMOUS_BRANCHES[gov] || [];
  branchSel.innerHTML = '<option value="">— اختاري الفرع —</option>' +
    list.map(b => `<option value="${esc(b.name)}">${esc(b.name)}</option>`).join('');
}

function onQadmousBranchChange() {
  const gov = document.getElementById('qadmous-gov')?.value;
  const name = document.getElementById('qadmous-branch')?.value;
  const details = document.getElementById('qadmous-branch-details');
  if (!details) return;
  const list = QADMOUS_BRANCHES[gov] || [];
  const br = list.find(b => b.name === name);
  if (!br) { details.style.display = 'none'; return; }
  const wa = QADMOUS_WA[gov];
  details.style.display = 'block';
  details.innerHTML = `
    <strong style="color:var(--green-dark);">📍 ${esc(br.name)}</strong>
    <div>العنوان: ${esc(br.address || '—')}</div>
    <div>الهاتف: <span dir="ltr">${esc(br.phone || '—')}</span></div>
    ${wa ? `<div style="font-size:.82rem;margin-top:4px;">واتساب/تليغرام الانطلاق في ${esc(gov)}: <span dir="ltr">${esc(wa)}</span></div>` : ''}
    <div style="font-size:.78rem;color:var(--muted);margin-top:4px;">يفضل التواصل مع الفرع قبل التوجه للتأكد من أوقات الدوام وتوفر خدمة الشحن.</div>
  `;
}

async function submitOrder(e) {
  e.preventDefault();

  const name = document.getElementById('c-name').value.trim();
  const phone = document.getElementById('c-phone').value.trim();
  const notes = document.getElementById('c-notes').value.trim();
  const company = document.getElementById('shipping-company').value;
  const pay = document.querySelector('input[name="payment"]:checked')?.value || 'cash_on_delivery';

  if (!company) { showToast('اختاري شركة الشحن أولاً'); return; }

  let city = null, address = null;
  let shippingGov = null, shippingBranch = null, shippingBranchDetails = null;

  if (company === 'القدموس') {
    shippingGov = document.getElementById('qadmous-gov').value;
    shippingBranch = document.getElementById('qadmous-branch').value;
    if (!shippingGov) { showToast('اختاري المحافظة'); return; }
    if (!shippingBranch) { showToast('اختاري الفرع'); return; }
    const list = QADMOUS_BRANCHES[shippingGov] || [];
    const br = list.find(b => b.name === shippingBranch);
    shippingBranchDetails = br ? `العنوان: ${br.address} | الهاتف: ${br.phone}` : '';
    city = shippingGov;
    address = br ? `فرع ${br.name} - ${br.address}` : '';
  } else {
    city = (document.getElementById('c-city')?.value || '').trim();
    address = (document.getElementById('c-address')?.value || '').trim();
  }

  const btn = document.getElementById('submit-order-btn');
  btn.disabled = true; btn.textContent = 'جارٍ إرسال الطلب...';

  let orderNumber = 'EL-' + Date.now().toString().slice(-6);
  let total = cartTotal();

  if (sb) {
    const items = APP.cart.map(it => it.type === 'bundle'
      ? { type: 'bundle', bundle_id: it.id, quantity: it.quantity }
      : { type: 'product', product_id: it.id, quantity: it.quantity });

    const { data, error } = await sb.rpc('create_order', {
      p_customer_name: name,
      p_phone: phone,
      p_city: city || null,
      p_address: address || null,
      p_notes: notes || null,
      p_payment_method: pay,
      p_items: items,
      p_shipping_company: company,
      p_shipping_governorate: shippingGov,
      p_shipping_branch: shippingBranch,
      p_shipping_branch_details: shippingBranchDetails
    });

    if (error) {
      console.error(error);
      alert('حدث خطأ أثناء حفظ الطلب: ' + error.message);
      btn.disabled = false; btn.textContent = 'تأكيد الطلب';
      return;
    }
    if (data) { orderNumber = data.order_number; total = data.total; }
  }

  let msg = `مرحباً ELORA Beauty 🌿\nطلب جديد رقم: ${orderNumber}\n`;
  msg += `الاسم: ${name}\nالهاتف: ${phone}\n`;
  msg += `شركة الشحن: ${company}\n`;
  if (company === 'القدموس') {
    msg += `المحافظة: ${shippingGov}\nالفرع: ${shippingBranch}\nتفاصيل الفرع: ${shippingBranchDetails}\n`;
  } else {
    if (city) msg += `المدينة: ${city}\n`;
    if (address) msg += `العنوان: ${address}\n`;
  }
  msg += `طريقة الدفع: ${PAYMENT_LABELS[pay] || pay}\n`;
  APP.cart.forEach(it => { msg += `- ${it.name} × ${it.quantity} = ${it.price * it.quantity} ل.س.ج\n`; });
  msg += `الإجمالي: ${total} ل.س.ج`;

  APP.cart = []; saveCart(); closeCheckout();

  document.getElementById('modal-root').innerHTML = `
    <div class="modal-backdrop">
      <div class="modal-box" style="text-align:center;">
        <div style="font-size:3rem;">🎉</div>
        <h3 style="border:none;justify-content:center;">تم استلام طلبك بنجاح!</h3>
        <p style="margin-bottom:8px;">رقم الطلب: <strong style="color:var(--green);">${esc(orderNumber)}</strong></p>
        <p style="font-size:.9rem;color:var(--muted);margin-bottom:16px;">سنتواصل معك قريباً لتأكيد التوصيل.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <a class="btn btn-wa" target="_blank" rel="noopener"
             href="https://wa.me/${CONFIG.WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}">
            💬 إرسال عبر واتساب
          </a>
          <button class="btn btn-cancel" onclick="closeCheckout()">إغلاق</button>
        </div>
      </div>
    </div>
  `;
}
// ======================== الإصلاحات وفروع الشحن ========================

// ===== فروع القدموس: تصحيح حسب الدليل وفصل المحافظات =====
(function () {
  const Q = QADMOUS_BRANCHES;
  const rename = (gov, from, to) => { const b = Q[gov].find(x => x.name === from); if (b) b.name = to; };
  rename('اللاذقية', 'جملة', 'جبلة');
  rename('اللاذقية', 'القرادة', 'القرداحة');
  rename('حلب', 'الجميلة', 'الجميلية');
  const fix = (gov, name, address) => { const b = Q[gov].find(x => x.name === name); if (b) b.address = address; };
  fix('اللاذقية', 'دوار الزراعة', 'بناية الياطر - جانب بوظة أمية');
  fix('حلب', 'السليمانية', 'جانب كازية تتان - شارع حج حبيب');
  fix('حمص وحماة', 'حمص - الحواش', 'الطريق العام مقابل مطعم إريبكا');

  const mixed = Q['حمص وحماة'], south = Q['الجنوبية والشرقية'];
  Q['حمص'] = mixed.filter(b => b.name.startsWith('حمص'));
  Q['حماة'] = mixed.filter(b => b.name.startsWith('حماة'));
  Q['السويداء'] = south.filter(b => b.name.startsWith('السويداء'));
  Q['درعا'] = south.filter(b => b.name.startsWith('درعا'));
  Q['الحسكة'] = south.filter(b => ['الحسكة', 'القامشلي'].includes(b.name));
  delete Q['حمص وحماة'];
  delete Q['الجنوبية والشرقية'];
})();

// ===== فروع مسارات: الاسم|العنوان|الهاتف =====
const MASARAT_RAW = {
  'دمشق وريفها': `المنطقة الصناعية|تقاطع الكراج - جانب الهرم المالي|0989555831
البرامكة|دخلة حلويات شامية، جانب نقليات باشورى|0989555848
الحريقة|شارع غسان قبل دخلة البريد|0989555794
الحمرا|شارع الحمرا مقابل مول لاميرادا|0989555834
جرمانا|مقابل مفرق القريات الضيق على الشارع العام|0989555836
نهر عيشة|خلف التاون سنتر - شارع المصانع|0989555839
أشرفية صحنايا|مقابل المستوصف|0989555854
عربين|ساحة الهرم - مقابل الهرم المالي|0989555724
يبرود|مقابل جامع أبو بكر الصديق|0989555856
الكسوة|مقابل الكازية العسكرية|0989555858
القطيفة|محمصة ومجمع السلطان - جانب الهرم للحوالات المالية|0989555882
معربا|حي الشرق - مقابل منتزه الخال|0989555780
النبك|شارع أمين - جانب الفصول الأربعة|0989555806
عدرا الصناعية|جانب مكتب الهرم للحوالات المالية|0989555915`,
  'حلب': `القوتلي|القوتلي|0989555816
السفيرة|جانب الهرم للحوالات المالية|0989555826
الفرقان|جانب إشارات الشرطة|0989555818
بستان الباشا|جانب مسبح العروبة|0989555821
السليمانية|جانب كازية تتان|0989555807
بستان كل آب|شارع الكوكتيلات|0989555825
الصالحين|جانب المقبرة|0989555811
المشارقة|مقابل سوق الهال القديم|0989555824
الباب|حي الريان، غرب دوار الراعي بـ 100 متر|0989555893
منبج|حي الحزاونة|0989555873
الشيخ مقصود|طلعة فروج عمار|0989555815
عين عرب|غرب الكراج القديم|0989555914`,
  'حمص': `الصناعة|المدخل الأول، خلف الدفاع المدني، مقابل القدسي للزيت|0989555881
شين|جانب مكتب الهرم للحوالات المالية|0989555895
عين العجوز|الطريق العام - جانب مجوهرات رشيد|0989555890
الرستن|الطريق العام|0989555779
القصير|مدخل القصير الرئيسي، مقابل الجمعية السورية للتنمية الاجتماعية|0984265555
الدبلان|غرب جامع الدروبي، دخلة مطعم أبو العز|0989555877
مرمريتا|الطريق العام، جانب الهرم المالي|0989555787`,
  'حماة': `مغيلة|خلف نادي السيف|0989555778
محردة|جانب الهرم المالي|0989555892
الحاضر|خلف الهجرة والجوازات|0989555870
السلمية|الكراج الجنوبي|0989555830
السقيلبية|جنوب دوار الكراج|09895558898
مصياف|شارع شتيوي سيفو - مقابل بناء الأسمر|0989555891
سلحب|شارع البلدية، جانب بالة ياسر|0939823498`,
  'اللاذقية': `المنطقة الصناعية|طريق المخفر، مقابل ليزر تك|0989555866
الريجة|خلف كراج البرلمان، مقابل رافي للحديد|0989555886
جبلة - المنطقة الصناعية|جانب مسجد علي بن أبي طالب|0989555863
القرداحة|طريق الفرن الآلي، قبل دوار المتحلق|0989555826
الزراعة|شارع الهجرة والجوازات، مقابل بن جبور، خلف مبنى الريجة|0989555867
جبلة - الكراج القديم|مقابل الباب الغربي للملعب البلدي|0989555885`,
  'طرطوس': `الصناعة|قرب المخفر|0989555859
شارع الثورة|مقابل السورية للتجارة|0989555857
الصفصافة|مفرق الصفصافة - جانب معصرة الخليل|0989555878
الخراب|خراب مرقية، أوتوستراد طرطوس بانياس|0989555879
دريكيش|شارع المحكمة - قرب الهرم للحوالات المالية|0989555897
صافيتا|الشارع الرئيسي، جانب المستوصف|0989555896
بانياس|أول طريق المنزلة، الطريق الخدمي|0989555884`,
  'السويداء': `السويداء|خلف مسرح التربية|0989555889`,
  'درعا': `الصنمين|طريق دمشق درعا القديم|0989555806
درعا|المنطقة الصناعية، الشارع الرئيسي|0989555887`,
  'إدلب': `سرمدا|طريق باب الهوى القديم، مقابل مكتبة الفداء|0989555872
مدينة إدلب|جانب الجامع الكبير، مقابل المجمع التربوي، خلف الأمن الجنائي|0989555871`
};
const MASARAT_BRANCHES = Object.fromEntries(Object.entries(MASARAT_RAW).map(([gov, text]) =>
  [gov, text.split('\n').map(l => { const [name, address, phone] = l.split('|'); return { name, address, phone }; })]));

// ===== اختيار الشركة ثم المحافظة ثم الفرع =====
const el = id => document.getElementById(id);
const branchesOf = () => ({ 'القدموس': QADMOUS_BRANCHES, 'مسارات': MASARAT_BRANCHES }[el('shipping-company')?.value] || {});
const optionsHtml = (first, list) => `<option value="">${first}</option>` +
  list.map(v => `<option value="${esc(v)}">${esc(v)}</option>`).join('');
const selectedBranch = () => (branchesOf()[el('qadmous-gov').value] || []).find(b => b.name === el('qadmous-branch').value);

window.onShippingCompanyChange = function () {
  const company = el('shipping-company').value;
  el('qadmous-fields').style.display = company ? 'flex' : 'none';
  el('qadmous-gov').innerHTML = optionsHtml('— اختاري المحافظة —', Object.keys(branchesOf()));
  onQadmousGovChange();
};
window.onQadmousGovChange = function () {
  const list = branchesOf()[el('qadmous-gov').value] || [];
  el('qadmous-branch').innerHTML = optionsHtml('— اختاري الفرع —', list.map(b => b.name));
  el('qadmous-branch-details').style.display = 'none';
};
window.onQadmousBranchChange = function () {
  const b = selectedBranch(), box = el('qadmous-branch-details');
  box.style.display = b ? 'block' : 'none';
  if (!b) return;
  const wa = el('shipping-company').value === 'القدموس' && QADMOUS_WA[el('qadmous-gov').value];
  box.innerHTML = `<strong>📍 ${esc(b.name)}</strong><div>العنوان: ${esc(b.address)}</div>
    <div>الهاتف: <span dir="ltr">${esc(b.phone)}</span></div>
    ${wa ? `<div>واتساب الانطلاق: <span dir="ltr">${esc(wa)}</span></div>` : ''}`;
};

// ===== تحديث أسعار السلة من قاعدة البيانات =====
const baseLoadCart = loadCart;
window.loadCart = function () {
  baseLoadCart();
  APP.cart = APP.cart.flatMap(c => {
    const list = c.type === 'bundle' ? APP.bundles : APP.products;
    // لا نلمس السلة إذا لم تصل بيانات حقيقية
    if (!list.length || ['p1', 'b1'].includes(list[0].id)) return [c];
    const x = list.find(i => i.id === c.id);
    return x ? [{ ...c, name: x.name, price: Number(x.price) }] : [];
  });
  saveCart();
};

const baseOpenCheckout = openCheckout;
window.openCheckout = async function () {
  await loadAppData();
  loadCart();
  baseOpenCheckout();
  if (el('masarat-fields')) el('masarat-fields').remove();
};

// ===== إرسال الطلب: لا رسالة نجاح إلا بعد الحفظ =====
window.submitOrder = async function (e) {
  e.preventDefault();
  if (!sb || APP.cart.some(c => ['p1', 'p2', 'p3', 'p4', 'b1'].includes(c.id))) {
    alert('تعذر الاتصال بالمتجر، حدّثي الصفحة أو اطلبي عبر واتساب.');
    return;
  }
  const name = el('c-name').value.trim(), phone = el('c-phone').value.trim();
  const notes = el('c-notes').value.trim(), company = el('shipping-company').value;
  const pay = document.querySelector('input[name="payment"]:checked').value;
  const gov = el('qadmous-gov').value, br = selectedBranch();
  if (!name || !phone) { showToast('أدخلي الاسم ورقم الهاتف'); return; }
  if (!company || !gov || !br) { showToast('اختاري الشركة والمحافظة والفرع'); return; }

  const details = `العنوان: ${br.address} | الهاتف: ${br.phone}`;
  const btn = el('submit-order-btn');
  btn.disabled = true; btn.textContent = 'جارٍ إرسال الطلب...';

  const { data, error } = await sb.rpc('create_order', {
    p_customer_name: name, p_phone: phone, p_city: gov,
    p_address: `فرع ${br.name} - ${br.address}`, p_notes: notes || null,
    p_payment_method: pay,
    p_items: APP.cart.map(it => ({ type: it.type, [it.type + '_id']: it.id, quantity: it.quantity })),
    p_shipping_company: company, p_shipping_governorate: gov,
    p_shipping_branch: br.name, p_shipping_branch_details: details
  });
  if (error || !data) {
    console.error(error);
    alert('لم يتم حفظ الطلب، حاولي مجدداً أو اطلبي عبر واتساب.');
    btn.disabled = false; btn.textContent = 'تأكيد الطلب';
    return;
  }

  const lines = APP.cart.map(it => `- ${it.name} × ${it.quantity} = ${it.price * it.quantity} ل.س.ج`).join('\n');
  const msg = `مرحباً ELORA Beauty 🌿\nطلب جديد رقم: ${data.order_number}\nالاسم: ${name}\nالهاتف: ${phone}\nشركة الشحن: ${company}\nالمحافظة: ${gov}\nالفرع: ${br.name}\n${details}\nطريقة الدفع: ${PAYMENT_LABELS[pay]}\n${lines}\nالإجمالي: ${data.total} ل.س.ج`;
  APP.cart = []; saveCart();

  el('modal-root').innerHTML = `
    <div class="modal-backdrop"><div class="modal-box" style="text-align:center;">
      <h3>🎉 تم استلام طلبك</h3>
      <p>رقم الطلب: <strong>${esc(data.order_number)}</strong></p>
      <p>احفظيه، وتابعي طلبك من صفحة <a href="track.html">تتبع الطلب</a>.</p>
      <div class="modal-actions" style="justify-content:center;">
        <a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}">💬 إرسال عبر واتساب</a>
        <button class="btn btn-cancel" onclick="closeCheckout()">إغلاق</button>
      </div>
    </div></div>`;
};

// ===== حجم القوائم المنسدلة =====
document.head.insertAdjacentHTML('beforeend', `<style>
  .modal-box select { width:100%; min-width:0; min-height:48px; font-size:16px; background-color:#fff; color:var(--text); }
  .modal-box select option { font-size:16px; }
</style>`);

// ===== حجم القوائم المنسدلة =====
document.head.insertAdjacentHTML('beforeend', `<style>
.modal-box select { width:100%; max-width:100%; min-width:0; height:48px; padding:8px 12px; font-size:16px; background-color:#fff; color:var(--text); text-overflow:ellipsis; }
</style>`);
