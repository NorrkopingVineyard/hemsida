import {defineArrayMember, defineField, defineType} from 'sanity'

export const card = defineType({
  name: 'card',
  title: 'Kort',
  type: 'object',
  fields: [
    defineField({name: 'title', title: 'Rubrik', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'description', title: 'Beskrivning', type: 'text', rows: 3}),
    defineField({name: 'image', title: 'Bild', type: 'image', options: {hotspot: true}}),
    defineField({name: 'link', title: 'Länk', type: 'link'}),
  ],
  preview: {select: {title: 'title', media: 'image'}},
})

export const cardGrid = defineType({
  name: 'cardGrid',
  title: 'Kortsektion',
  type: 'object',
  fields: [
    defineField({name: 'heading', title: 'Sektionsrubrik', type: 'string'}),
    defineField({
      name: 'cards', title: 'Kort', type: 'array', of: [defineArrayMember({type: 'card'})],
      validation: (rule) => rule.min(1).max(6).required(),
    }),
  ],
  preview: {select: {title: 'heading'}, prepare: ({title}) => ({title: title || 'Kortsektion'})},
})
