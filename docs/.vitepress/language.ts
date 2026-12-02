// Choose the locale before VitePress mounts on pages that have an English version.
export const languageScript = `
(() => {
  const url = new URL(window.location.href);
  const englishPages = {
    '/': '/en/',
    '/index.html': '/en/',
    '/download': '/en/download.html',
    '/download.html': '/en/download.html',
    '/ios': '/en/ios/',
    '/ios/': '/en/ios/',
    '/ios/index.html': '/en/ios/'
  };
  const englishPage = englishPages[url.pathname];
  const isEnglishPage = url.pathname === '/en' || url.pathname.startsWith('/en/');
  if (!englishPage && !isEnglishPage) return;

  const storageKey = 'saltplayer-language';
  const selectedLanguage = url.searchParams.get('lang');
  if (selectedLanguage === (isEnglishPage ? 'en' : 'zh')) {
    try {
      window.localStorage.setItem(storageKey, selectedLanguage);
      url.searchParams.delete('lang');
      window.history.replaceState(window.history.state, '', url);
    } catch {
      // Keep the explicit choice in the URL when storage is unavailable.
    }
    return;
  }

  if (isEnglishPage) return;

  let language;
  try {
    language = window.localStorage.getItem(storageKey);
  } catch {}

  if (language !== 'zh' && language !== 'en') {
    const primaryLanguage = navigator.languages?.[0] || navigator.language;
    language = primaryLanguage?.toLowerCase().split('-')[0] === 'zh' ? 'zh' : 'en';
  }

  if (language === 'en') {
    url.pathname = englishPage;
    window.location.replace(url.href);
  }
})();
`
