import {defineField, defineType} from 'sanity'

export const textSection = defineType({
  name: 'textSection',
  title: 'Textsektion',
  type: 'object',
  fields: [
    defineField({name: 'heading', title: 'Rubrik', type: 'string'}),
    defineField({name: 'body', title: 'Text', type: 'richText', validation: (rule) => rule.required()}),
  ],
  preview: {select: {title: 'heading'}, prepare: ({title}) => ({title: title || 'Textsektion'})},
})
