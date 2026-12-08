import {at, defineMigration, setIfMissing} from 'sanity/migrate'

const fields = [
  ['footerIntro', 'intro'],
  ['footerColumns', 'columns'],
  ['address', 'address'],
  ['email', 'email'],
  ['phone', 'phone'],
  ['copyright', 'copyright'],
] as const

export default defineMigration({
  title: 'Group site settings footer fields into a footer object',
  documentTypes: ['siteSettings'],
  migrate: {
    document(document) {
      const populatedFields = fields.filter(([source]) => document[source] != null)
      if (!populatedFields.length) return []

      // Preserve existing nested values and legacy fields, so this can safely run again.
      return [
        at('footer', setIfMissing({_type: 'footerSettings'})),
        at(['footer', '_type'], setIfMissing('footerSettings')),
        ...populatedFields.map(([source, target]) =>
          at(['footer', target], setIfMissing(document[source])),
        ),
      ]
    },
  },
})
