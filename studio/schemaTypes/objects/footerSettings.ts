import {defineArrayMember, defineField, defineType} from 'sanity'

export const footerSettings = defineType({
  name: 'footerSettings',
  title: 'Sidfot',
  type: 'object',
  fields: [
    defineField({name: 'intro', title: 'Text i sidfoten', type: 'text', rows: 3}),
    defineField({
      name: 'columns',
      title: 'Länkkolumner',
      type: 'array',
      of: [defineArrayMember({type: 'footerColumn'})],
    }),
    defineField({name: 'address', title: 'Adress', type: 'text', rows: 3}),
    defineField({
      name: 'email',
      title: 'E-postadress',
      type: 'string',
      validation: (rule) => rule.email(),
    }),
    defineField({name: 'phone', title: 'Telefonnummer', type: 'string'}),
    defineField({
      name: 'socialMedia',
      title: 'Sociala medier',
      type: 'object',
      description: 'Lägg till länkar för att visa klickbara ikoner i sidfoten.',
      fields: [
        defineField({
          name: 'instagram',
          title: 'Instagram',
          type: 'url',
          description: 'Fullständig webbadress till församlingens Instagram-profil.',
          validation: (rule) => rule.uri({scheme: ['http', 'https'], allowRelative: false}),
        }),
        defineField({
          name: 'facebook',
          title: 'Facebook',
          type: 'url',
          description: 'Fullständig webbadress till församlingens Facebook-sida.',
          validation: (rule) => rule.uri({scheme: ['http', 'https'], allowRelative: false}),
        }),
      ],
    }),
    defineField({name: 'copyright', title: 'Upphovsrättstext', type: 'string'}),
  ],
})
