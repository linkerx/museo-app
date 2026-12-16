// Reemplazo de piwik-react-router: carga Matomo y registra cada cambio de ruta
const url = (import.meta.env.VITE_MATOMO_URL || 'https://stats.emmanozzi.org').replace(/\/$/, '');
const siteId = import.meta.env.VITE_MATOMO_SITE_ID || '1';

const _paq = (window._paq = window._paq || []);
_paq.push(['setTrackerUrl', `${url}/piwik.php`]);
_paq.push(['setSiteId', siteId]);
_paq.push(['enableLinkTracking']);

if (import.meta.env.PROD) {
  const s = document.createElement('script');
  s.async = true;
  s.src = `${url}/piwik.js`;
  document.head.appendChild(s);
}

function track(location) {
  _paq.push(['setCustomUrl', location.pathname + location.search]);
  _paq.push(['setDocumentTitle', document.title]);
  _paq.push(['trackPageView']);
}

export default {
  connectToHistory(history) {
    track(history.location);
    history.listen((location) => track(location));
    return history;
  },
};
