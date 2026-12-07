/**
 * Smoothly scrolls to a section by ID while compensating for the fixed navbar height.
 */
export function scrollToSectionById(id, offset = 90) {
  if (typeof window === 'undefined') return;
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  if (el) {
    window.scrollTo({
      top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset),
      behavior: 'smooth',
    });
  }
}
