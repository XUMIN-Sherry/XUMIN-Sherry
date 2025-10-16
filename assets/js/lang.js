
// Simple bilingual switch using data-lang attributes.
// Stores selected language in localStorage.
(function(){
  const texts = document.querySelectorAll('[data-lang]');
  function applyLang(lang){
    texts.forEach(el=>{
      const v = el.getAttribute('data-lang-' + lang);
      if(v !== null){ el.innerText = v; }
    });
    localStorage.setItem('site_lang', lang);
  }
  window.toggleLang = function(){
    const cur = localStorage.getItem('site_lang') || 'en';
    const next = cur === 'en' ? 'cn' : 'en';
    applyLang(next);
    const btn = document.getElementById('langBtn');
    if(btn) btn.innerText = next === 'en' ? 'EN' : '中';
  };
  document.addEventListener('DOMContentLoaded', function(){
    const init = localStorage.getItem('site_lang') || 'en';
    applyLang(init);
    const btn = document.getElementById('langBtn');
    if(btn) btn.innerText = init === 'en' ? 'EN' : '中';
  });
})();
