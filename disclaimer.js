/* Free Space: entry disclaimer bar */
(function(){
  "use strict";
  var KEY = 'fs_disclaimer_v1';
  try { if (localStorage.getItem(KEY) === 'accepted') return; } catch(_) {}

  var ar = true;
  try { ar = JSON.parse(localStorage.getItem('ss_lang') || 'null') !== 'en'; } catch(_) {}

  var T = ar ? {
    title: 'إخلاء مسؤولية',
    text: 'Free Space منصة للدعم النفسي والتوعية، ولا تقدّم تشخيصًا أو علاجًا، ولا تغني عن الطبيب أو الأخصائي النفسي المرخّص. ردود المساعد الذكي قد تخطئ. المنصة ليست خدمة طوارئ. باستمرارك فأنت تقر بأنك قرأت هذا ووافقت عليه.',
    sos: 'لو أنت في خطر الآن:', amb: 'الإسعاف',
    yes: 'أوافق', no: 'لا أوافق',
    closed: 'تم إغلاق المنصة',
    why: 'لا يمكن استخدام Free Space بدون الموافقة على إخلاء المسؤولية. يمكنك إغلاق هذه الصفحة.',
    back: 'العودة لقراءة الإخلاء'
  } : {
    title: 'Disclaimer',
    text: 'Free Space offers psychological support and awareness. It does not diagnose or treat, and does not replace a doctor or licensed therapist. The AI assistant can be wrong. This is not an emergency service. By continuing you confirm you have read and agree to this.',
    sos: 'If you are in danger now:', amb: 'Ambulance',
    yes: 'I agree', no: 'I do not agree',
    closed: 'The platform is closed',
    why: 'Free Space cannot be used without agreeing to the disclaimer. You can close this page.',
    back: 'Read the disclaimer again'
  };

  var css = document.createElement('style');
  css.textContent =
    '#fsDisc{position:fixed;left:0;right:0;bottom:0;z-index:2147483647;max-height:60vh;overflow:auto;background:#0b1a3a;color:#e6eefc;border-top:2px solid #7dd3fc;padding:.8rem 1rem calc(.8rem + env(safe-area-inset-bottom,0px));font:400 .88rem/1.6 system-ui,Tahoma,sans-serif;display:flex;flex-wrap:wrap;align-items:center;gap:.7rem}' +
    '#fsDisc.closed{top:0;max-height:none;flex-direction:column;justify-content:center;text-align:center;border:0;background:#06102a}' +
    '#fsDisc div.t{flex:1 1 320px}#fsDisc.closed div.t{flex:0 0 auto;max-width:420px}' +
    '#fsDisc a{color:#7dd3fc;font-weight:700}' +
    '#fsDisc button{font:600 .92rem system-ui,Tahoma,sans-serif;border-radius:999px;padding:.55rem 1.4rem;cursor:pointer;border:1px solid rgba(230,238,252,.45);background:transparent;color:#e6eefc}' +
    '#fsDisc button.y{background:#3b82f6;border-color:#3b82f6;color:#fff}' +
    '#fsDisc button:focus-visible{outline:3px solid #7dd3fc;outline-offset:2px}';
  document.head.appendChild(css);

  var box = document.createElement('div');
  box.id = 'fsDisc';
  box.dir = ar ? 'rtl' : 'ltr';
  box.lang = ar ? 'ar' : 'en';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', T.title);
  // outside <body> so the platform can be locked without locking this bar
  document.documentElement.appendChild(box);

  var sos = '<br>' + T.sos + ' <a href="tel:16328">16328</a> / ' + T.amb + ' <a href="tel:123">123</a>';

  function ask(){
    box.className = '';
    document.body.style.display = '';
    document.body.inert = true;
    box.innerHTML = '<div class="t"><strong>' + T.title + ':</strong> ' + T.text + sos + '</div>' +
      '<button type="button" class="y" data-a="yes">' + T.yes + '</button>' +
      '<button type="button" data-a="no">' + T.no + '</button>';
  }
  function close(){
    window.close(); // browsers usually block this, so the screen below locks the platform
    document.body.inert = true;
    document.body.style.display = 'none';
    box.className = 'closed';
    box.innerHTML = '<div class="t"><h2>' + T.closed + '</h2><p>' + T.why + sos + '</p></div>' +
      '<button type="button" data-a="back">' + T.back + '</button>';
  }

  box.addEventListener('click', function(e){
    var b = e.target.closest('[data-a]');
    if (!b) return;
    var a = b.getAttribute('data-a');
    if (a === 'no') close();
    else if (a === 'back') ask();
    else {
      try { localStorage.setItem(KEY, 'accepted'); } catch(_) {}
      document.body.inert = false;
      box.remove();
    }
  });
  ask();
})();

