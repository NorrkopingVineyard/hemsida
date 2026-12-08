import {defineField, defineType} from 'sanity'

export const oneOffEvent = defineType({
  name: 'event',
  title: 'Engångsevenemang',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Evenemangets namn',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Webbadress',
      type: 'slug',
      options: {source: 'name'},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'summary', title: 'Kort sammanfattning', type: 'text', rows: 2}),
    defineField({
      name: 'startsAt',
      title: 'Börjar',
      type: 'datetime',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'endsAt',
      title: 'Slutar',
      type: 'datetime',
      validation: (rule) =>
        rule.custom((end, context) => {
          const start = context.document?.startsAt
          if (typeof start === 'string' && end && new Date(end) < new Date(start)) {
            return 'Sluttiden måste vara efter starttiden'
          }
          return true
        }),
    }),
    defineField({name: 'location', title: 'Plats', type: 'string'}),
    defineField({name: 'image', title: 'Evenemangsbild', type: 'image', options: {hotspot: true}}),
    defineField({name: 'imageAlt', title: 'Bildbeskrivning', type: 'string'}),
    defineField({name: 'description', title: 'Information om evenemanget', type: 'richText'}),
    defineField({name: 'registrationUrl', title: 'Anmälningslänk', type: 'url'}),
  ],
  preview: {select: {title: 'name', subtitle: 'startsAt', media: 'image'}},
})
