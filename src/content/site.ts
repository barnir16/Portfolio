/**
 * Site-wide settings.
 */

/**
 * Year in the footer copyright line - the year the site was first published.
 * A fixed value on purpose: a copyright notice shows the publication year,
 * and Next.js (with cacheComponents) won't prerender a page that calls
 * new Date(), since the value could change between builds and visits.
 */
export const copyrightYear = 2026;

/** Browser tab title, also used as the share preview title. */
export const siteTitle = "Bar Muller Nir - Portfolio";

/** Short description shown under the title in search results and link previews. */
export const siteDescription =
  "Computer Science student at HIT. Take a look at my projects, or ask the site's AI assistant about my background.";
