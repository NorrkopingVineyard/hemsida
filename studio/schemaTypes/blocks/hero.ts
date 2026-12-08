import {defineField, defineType} from 'sanity'

export const hero = defineType({
  name: 'hero',
  title: 'Toppsektion',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Överrubrik', type: 'string'}),
    defineField({name: 'heading', title: 'Rubrik', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'intro', title: 'Ingress', type: 'text', rows: 3}),
    defineField({name: 'image', title: 'Bild', type: 'image', options: {hotspot: true}}),
    defineField({name: 'imageAlt', title: 'Bildbeskrivning', type: 'string'}),
    defineField({name: 'link', title: 'Knapp eller länk', type: 'link'}),
  ],
  preview: {select: {title: 'heading', subtitle: 'eyebrow', media: 'image'}},
})
