import {defineArrayMember, defineField, defineType} from 'sanity'

export const faqItem = defineType({
  name: 'faqItem', title: 'Fråga och svar', type: 'object',
  fields: [
    defineField({name: 'question', title: 'Fråga', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'answer', title: 'Svar', type: 'richText', validation: (rule) => rule.required()}),
  ],
  preview: {select: {title: 'question'}},
})

export const faqList = defineType({
  name: 'faqList', title: 'Vanliga frågor', type: 'object',
  fields: [
    defineField({name: 'heading', title: 'Sektionsrubrik', type: 'string'}),
    defineField({name: 'items', title: 'Frågor', type: 'array', of: [defineArrayMember({type: 'faqItem'})]}),
  ],
  preview: {select: {title: 'heading'}, prepare: ({title}) => ({title: title || 'Vanliga frågor'})},
})
