function requireValue(value: string | undefined, name: string): string {
  const resolved = value?.trim()
  if (!resolved) {
    throw new Error(`Missing ${name}. Set it in studio/.env.local or the Studio build environment.`)
  }
  return resolved
}

export const projectId = requireValue(
  process.env.SANITY_STUDIO_PROJECT_ID,
  'SANITY_STUDIO_PROJECT_ID',
)
export const dataset = requireValue(process.env.SANITY_STUDIO_DATASET, 'SANITY_STUDIO_DATASET')
export const previewOrigin =
  process.env.SANITY_STUDIO_PREVIEW_ORIGIN?.trim() || 'http://127.0.0.1:5173'
