import {defineArrayMember, defineField, defineType} from 'sanity'

export const richText = defineType({
  name: 'richText',
  title: 'Formaterad text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Brödtext', value: 'normal'},
        {title: 'Rubrik 2', value: 'h2'},
        {title: 'Rubrik 3', value: 'h3'},
        {title: 'Citat', value: 'blockquote'},
      ],
      marks: {
        annotations: [
          defineField({
            name: 'link',
            title: 'Länk',
            type: 'object',
            fields: [
              defineField({name: 'href', title: 'Webbadress', type: 'url', validation: (rule) => rule.required()}),
              defineField({name: 'openInNewTab', title: 'Öppna i en ny flik', type: 'boolean'}),
            ],
          }),
        ],
      },
    }),
  ],
})
