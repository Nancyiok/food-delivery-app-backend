export function generateSlug(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '') // remove non-alphanumeric chars
    .replace(/[\s_-]+/g, '-') // collapse spaces/underscores/hyphens into one hyphen
    .replace(/^-+|-+$/g, ''); // trim leading and trailing hyphens
}
