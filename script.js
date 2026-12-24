const button = document.getElementById('lang');
function setLanguage(lang) {
  document.documentElement.lang = lang;
  button.textContent = lang === 'ko' ? 'English' : '한국어';
}
let saved = 'en';
try { saved = localStorage.getItem('cv-language') || 'en'; } catch {}
setLanguage(saved === 'ko' ? 'ko' : 'en');
button.hidden = false;
button.addEventListener('click', () => {
  const next = document.documentElement.lang === 'ko' ? 'en' : 'ko';
  setLanguage(next);
  try { localStorage.setItem('cv-language', next); } catch {}
});
