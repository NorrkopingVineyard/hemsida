import {defineField, defineType} from 'sanity'

export const imageAndText = defineType({
  name: 'imageAndText',
  title: 'Bild och text',
  type: 'object',
  fields: [
    defineField({name: 'heading', title: 'Rubrik', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'body', title: 'Text', type: 'richText'}),
    defineField({name: 'image', title: 'Bild', type: 'image', options: {hotspot: true}, validation: (rule) => rule.required()}),
    defineField({name: 'imageAlt', title: 'Bildbeskrivning', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'link', title: 'Länk', type: 'link'}),
    defineField({
      name: 'imagePosition', title: 'Bildplacering', type: 'string', initialValue: 'left',
      options: {layout: 'radio', list: [{title: 'Vänster', value: 'left'}, {title: 'Höger', value: 'right'}]},
    }),
  ],
  preview: {select: {title: 'heading', media: 'image'}},
})
