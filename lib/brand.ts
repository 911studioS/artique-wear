export const BRAND_NAME = 'Artique Wear'

// The old store name is never shown. An empty name, or the old one, falls back to the new name.
export function cleanBrand(value: unknown): string {
  const text = typeof value === 'string' ? value.trim() : ''
  if (!text || /^zank\s*studio$/i.test(text)) return BRAND_NAME
  return text
}
