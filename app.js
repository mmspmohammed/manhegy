// fixes.js — يُحمّل بعد app.js مباشرة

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
