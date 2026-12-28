// ElseWatcher: what the three pages share. No cookies, no statistics, nothing asked to other sites.

// The address on Google Play, once published: https://play.google.com/store/apps/details?id=com.elsewatcher.mobile
// Empty: the pages say that it is coming, and the QR opens the app only where it is already installed.
const STORE = '';

(function () {
  const root = document.documentElement;
  const wanted = new URLSearchParams(location.search).get('lang');
  let kept = null;
  try { kept = localStorage.getItem('elsewatcher.lang'); } catch { /* storage switched off */ }
  const known = (l) => (l === 'it' || l === 'en' ? l : null);
  const show = (lang) => {
    root.dataset.lang = root.lang = lang;
    document.querySelectorAll('.langs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.set === lang)));
    const title = document.querySelector(`meta[name="title-${lang}"]`);
    if (title) document.title = title.content;
    document.querySelectorAll('img[data-it]').forEach((img) => { img.src = img.dataset[lang]; img.alt = img.getAttribute(`data-alt-${lang}`); });
    document.dispatchEvent(new CustomEvent('lang', { detail: lang }));
  };
  document.querySelectorAll('.langs button').forEach((b) => b.addEventListener('click', () => {
    try { localStorage.setItem('elsewatcher.lang', b.dataset.set); } catch { /* the choice lasts for this page */ }
    show(b.dataset.set);
  }));
  show(known(wanted) ?? known(kept) ?? (navigator.language.toLowerCase().startsWith('it') ? 'it' : 'en'));
  document.querySelectorAll('[data-store]').forEach((el) => { el.hidden = (el.dataset.store === 'yes') !== !!STORE; if (el.tagName === 'A' && STORE) el.href = STORE; });
})();
