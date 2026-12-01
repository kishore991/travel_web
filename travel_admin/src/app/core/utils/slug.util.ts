export function generateSlug(text: string | null | undefined): string {
  if (!text) {
    return '';
  }
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function ensureSlug(slug: string | null | undefined, fallbackText: string | null | undefined): string {
  const cleanSlug = (slug || '').trim();
  return cleanSlug ? generateSlug(cleanSlug) : generateSlug(fallbackText);
}
