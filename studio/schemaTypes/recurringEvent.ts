import {defineField, defineType} from 'sanity'

export const recurringEvent = defineType({
  name: 'recurringEvent',
  title: 'Återkommande samlingar',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Samlingens namn',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      initialValue: 'active',
      options: {
        layout: 'radio',
        list: [
          {title: 'Aktiv', value: 'active'},
          {title: 'Pausad', value: 'paused'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'frequency',
      title: 'Hur ofta',
      type: 'string',
      initialValue: 'weekly',
      options: {
        layout: 'radio',
        list: [
          {title: 'Varje vecka', value: 'weekly'},
          {title: 'Varannan vecka', value: 'fortnightly'},
          {title: 'Varje månad', value: 'monthly'},
          {title: 'Annat', value: 'other'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'dayOfWeek',
      title: 'Veckodag',
      type: 'string',
      options: {
        list: [
          {title: 'Måndag', value: 'monday'},
          {title: 'Tisdag', value: 'tuesday'},
          {title: 'Onsdag', value: 'wednesday'},
          {title: 'Torsdag', value: 'thursday'},
          {title: 'Fredag', value: 'friday'},
          {title: 'Lördag', value: 'saturday'},
          {title: 'Söndag', value: 'sunday'},
        ],
      },
      hidden: ({parent}) => parent?.frequency === 'other',
    }),
    defineField({
      name: 'startTime',
      title: 'Starttid',
      type: 'string',
      description: 'Ange tiden med 24-timmarsklocka, till exempel 10:30.',
    }),
    defineField({
      name: 'endTime',
      title: 'Sluttid',
      type: 'string',
      description: 'Valfritt. Använd 24-timmarsklocka.',
    }),
    defineField({
      name: 'scheduleNote',
      title: 'Tidsinformation',
      type: 'string',
      description: 'Ange detaljer, till exempel ”första söndagen i månaden” eller ändringar vid helger.',
    }),
    defineField({name: 'location', title: 'Plats', type: 'string'}),
    defineField({name: 'summary', title: 'Kort beskrivning', type: 'text', rows: 3}),
    defineField({name: 'image', title: 'Bild', type: 'image', options: {hotspot: true}}),
    defineField({name: 'imageAlt', title: 'Bildbeskrivning', type: 'string'}),
    defineField({name: 'moreInfoUrl', title: 'Länk för mer information', type: 'url'}),
  ],
  preview: {select: {title: 'name', subtitle: 'dayOfWeek', media: 'image'}},
})
