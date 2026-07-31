/**
 * Express router.param middleware for `:lang` route parameter.
 *
 * Rules:
 *  - Accepts: en, tr  (lowercase — canonical form)
 *  - Uppercase / mixed-case variants (EN, Tr, …) → 301 redirect to lowercase
 *  - Previously-supported es/de/fr → 301 redirect to the EN equivalent path
 *  - Anything else → 404
 */

const VALID_LANGS = new Set(['en', 'tr']);
const REMOVED_LANGS = new Set(['es', 'de', 'fr']);

module.exports = function validateLang(req, res, next, lang) {
  const lower = lang.toLowerCase();

  if (REMOVED_LANGS.has(lower)) {
    // Spanish/German/French used to be supported — send old links/bookmarks to
    // the English equivalent instead of 404ing them.
    const newPath = req.originalUrl.replace(
      new RegExp(`^/${escapeForRegex(lang)}(/|$)`, 'i'),
      '/en$1'
    );
    return res.redirect(301, newPath);
  }

  if (!VALID_LANGS.has(lower)) {
    // Not a valid language code — hard 404, do not serve content
    return res.status(404).render('404', {
      pageTitle: 'Page Not Found',
      isAuthenticated: req.session?.isLoggedIn || false,
      lang: 'TR',
    });
  }

  if (lang !== lower) {
    // Uppercase or mixed-case lang → 301 to lowercase canonical URL.
    // Replace only the first path segment to avoid clobbering slugs that
    // happen to contain the lang string (e.g. /DE/products/de-30-oven).
    const newPath = req.originalUrl.replace(
      new RegExp(`^/${escapeForRegex(lang)}(/|$)`, 'i'),
      `/${lower}$1`
    );
    return res.redirect(301, newPath);
  }

  // Keep res.locals.lang in sync (used by nav middleware + controllers)
  res.locals.lang = lower.toUpperCase();
  next();
};

function escapeForRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
