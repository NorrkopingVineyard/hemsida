import {defineArrayMember, defineField, defineType} from 'sanity'
import {CalendarIcon} from '@sanity/icons/Calendar'

export const eventsSection = defineType({
  name: 'eventsSection',
  title: 'Utvalda evenemang',
  type: 'object',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Sektionsrubrik',
      type: 'string',
      initialValue: 'På gång',
    }),
    defineField({name: 'intro', title: 'Introduktion', type: 'text', rows: 3}),
    defineField({
      name: 'events',
      title: 'Evenemang',
      type: 'array',
      description:
        'Välj återkommande samlingar och engångsevenemang. Dra dem till önskad ordning. Pausade samlingar och avslutade evenemang visas inte.',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'recurringEvent'}, {type: 'event'}],
          options: {disableNew: true},
        }),
      ],
      validation: (rule) => rule.required().min(1).unique(),
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({
      title: title || 'Utvalda evenemang',
      subtitle: 'Utvalda samlingar och engångsevenemang i vald ordning',
    }),
  },
})

export const recurringEventsSection = defineType({
  name: 'recurringEventsSection',
  title: 'Återkommande samlingar',
  type: 'object',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Sektionsrubrik',
      type: 'string',
      initialValue: 'Återkommande samlingar',
    }),
    defineField({
      name: 'intro',
      title: 'Introduktion',
      type: 'text',
      rows: 3,
      description: 'Visar automatiskt aktiva återkommande samlingar. Pausade samlingar visas inte.',
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({
      title: title || 'Återkommande samlingar',
      subtitle: 'Aktiva samlingar, sorterade efter namn',
    }),
  },
})

export const upcomingEventsSection = defineType({
  name: 'upcomingEventsSection',
  title: 'Kommande evenemang',
  type: 'object',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Sektionsrubrik',
      type: 'string',
      initialValue: 'På gång',
    }),
    defineField({
      name: 'intro',
      title: 'Introduktion',
      type: 'text',
      rows: 3,
      description:
        'Visar automatiskt kommande och pågående engångsevenemang, med det närmaste först.',
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({
      title: title || 'På gång',
      subtitle: 'Kommande och pågående engångsevenemang',
    }),
  },
})
