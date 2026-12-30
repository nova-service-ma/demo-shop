/* دار الضيافة — القائمة والطلب */
(function () {
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      var on = drawer.classList.toggle('on');
      burger.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  }

  var form = document.getElementById('oForm');
  if (!form || !window.PRODUCTS) { return; }

  var WA = '212600000000';
  var slug = '';
  try { slug = new URLSearchParams(location.search).get('p') || ''; } catch (e) {}
  var product = window.PRODUCTS.filter(function (p) { return p.slug === slug; })[0] || window.PRODUCTS[0];
  var qty = 1;

  function money(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  var box = document.getElementById('oProd');
  if (box && product) {
    box.innerHTML = '<img src="' + product.img + '" alt="">' +
      '<div><b>' + product.name + '</b><span>' + money(product.price) + ' د.م</span></div>';
  }

  var qVal = document.getElementById('qVal');
  function setQty(n) {
    qty = Math.max(1, Math.min(20, n));
    if (qVal) { qVal.textContent = qty; }
  }
  var plus = document.getElementById('qPlus'), minus = document.getElementById('qMinus');
  if (plus) { plus.addEventListener('click', function () { setQty(qty + 1); }); }
  if (minus) { minus.addEventListener('click', function () { setQty(qty - 1); }); }

  var err = document.getElementById('oErr');
  function showErr(msg) { err.textContent = msg; err.hidden = false; }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    err.hidden = true;
    var name = (document.getElementById('fName').value || '').trim();
    var phone = (document.getElementById('fPhone').value || '').replace(/[^\d+]/g, '');
    var city = (document.getElementById('fCity').value || '').trim();
    var addr = (document.getElementById('fAddr').value || '').trim();
    var note = (document.getElementById('fNote').value || '').trim();

    if (name.length < 3) { showErr('كتب الاسم الكامل.'); return; }
    if (!/^(\+?212|0)[5-7]\d{8}$/.test(phone)) { showErr('رقم الهاتف ماشي صحيح. مثال: 0612345678'); return; }
    if (city.length < 2) { showErr('كتب المدينة.'); return; }
    if (addr.length < 5) { showErr('كتب العنوان الكامل باش نوصلو ليك.'); return; }

    var total = product.price * qty;
    var lines = [
      'سلام، بغيت نطلب من دار الضيافة:',
      '• المنتوج: ' + product.name,
      '• الثمن: ' + money(product.price) + ' د.م',
      '• الكمية: ' + qty,
      '• المجموع: ' + money(total) + ' د.م',
      '• الاسم: ' + name,
      '• الهاتف: ' + phone,
      '• المدينة: ' + city,
      '• العنوان: ' + addr
    ];
    if (note) { lines.push('• ملاحظة: ' + note); }
    lines.push('• الدفع: عند التوصيل');
    window.location.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n'));
  });
})();
