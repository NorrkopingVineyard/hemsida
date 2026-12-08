import {defineField, defineType} from 'sanity'

export const link = defineType({
  name: 'link',
  title: 'Länk',
  type: 'object',
  fields: [
    defineField({name: 'label', title: 'Länktext', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'page',
      title: 'Sida',
      type: 'reference',
      to: [{type: 'page'}],
      options: {disableNew: true},
    }),
    defineField({name: 'url', title: 'Extern webbadress', type: 'url'}),
    defineField({
      name: 'openInNewTab',
      title: 'Öppna den externa länken i en ny flik',
      type: 'boolean',
      initialValue: false,
      hidden: ({parent}) => !parent?.url,
    }),
  ],
  validation: (rule) =>
    rule.custom((value) => {
      if (!value) return true
      return Boolean(value.page) !== Boolean(value.url) || 'Välj antingen en sida eller en extern webbadress'
    }),
  preview: {select: {title: 'label'}},
})
