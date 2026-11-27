/**
 * Resolves static asset URLs from the `public/` folder so they work both
 * locally and when hosted on GitHub Pages under a repository subpath
 * (for example `/avishek-pal-portfolio/`).
 *
 * @param {string} relativePath - Path relative to `public/` (e.g. "images/profile.jpg")
 * @returns {string} Fully resolved URL including Vite's BASE_URL
 */
export function assetUrl(relativePath) {
  if (!relativePath) return '';
  if (/^(https?:)?\/\//i.test(relativePath) || relativePath.startsWith('data:')) {
    return relativePath;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = relativePath.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}
