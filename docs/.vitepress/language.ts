export const languageStorageKey = 'saltplayer-language'

export function pagePath(relativePath: string) {
  return '/' + relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')
}

// Select the language before VitePress mounts on a direct visit.
export function createLanguageScript(translatedPaths: string[]) {
  return `
(() => {
  const url = new URL(window.location.href);
  const isEnglishPage = url.pathname === '/en' || url.pathname.startsWith('/en/');
  const storageKey = ${JSON.stringify(languageStorageKey)};
  const selectedLanguage = url.searchParams.get('lang');

  if (selectedLanguage === (isEnglishPage ? 'en' : 'zh')) {
    try {
      window.localStorage.setItem(storageKey, selectedLanguage);
      url.searchParams.delete('lang');
      window.history.replaceState(window.history.state, '', url);
    } catch {}
    return;
  }

  if (isEnglishPage || document.referrer.startsWith(url.origin + '/')) return;

  // Keep links to localized headings on their original page.
  if (/%[89a-f][0-9a-f]/i.test(url.hash)) return;

  const translatedPaths = new Set(${JSON.stringify(translatedPaths)});
  const path = url.pathname.replace(/\\/index\\.html$/, '/');
  const englishPath = [path, path + '/', path + '.html'].find(path => translatedPaths.has(path));
  if (!englishPath) return;

  let language;
  try {
    language = window.localStorage.getItem(storageKey);
  } catch {}

  if (language !== 'zh' && language !== 'en') {
    const primaryLanguage = navigator.languages?.[0] || navigator.language;
    language = primaryLanguage?.toLowerCase().split('-')[0] === 'zh' ? 'zh' : 'en';
  }

  if (language === 'en') {
    url.pathname = '/en' + englishPath;
    window.location.replace(url.href);
  }
})();
`
}
