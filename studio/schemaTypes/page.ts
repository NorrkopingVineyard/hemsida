import {defineArrayMember, defineField, defineType} from 'sanity'

export const page = defineType({
  name: 'page',
  title: 'Sida',
  type: 'document',
  groups: [
    {name: 'content', title: 'Sidinnehåll', default: true},
    {name: 'seo', title: 'Sök och delning'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Sidans namn',
      type: 'string',
      group: 'content',
      description: 'Sidans namn på webbplatsen och i Studio.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Webbadress',
      type: 'slug',
      group: 'content',
      options: {source: 'title'},
      description: 'Sidans sista del i webbadressen. Exempel: ”om-oss” ger adressen /om-oss.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Kort sammanfattning',
      type: 'text',
      rows: 2,
      group: 'seo',
      description:
        'Används som reservtext i sökresultat och förhandsvisningar av länkar. Texten visas inte på själva sidan. Sökbeskrivningen nedan har företräde.',
    }),
    defineField({
      name: 'sections',
      title: 'Sidsektioner',
      type: 'array',
      group: 'content',
      description: 'Lägg till och ordna innehållssektionerna på sidan.',
      options: {
        insertMenu: {
          views: [
            {
              name: 'grid',
              previewImageUrl: (type) => `/static/section-previews/${type}.svg`,
            },
            {name: 'list'},
          ],
        },
      },
      of: [
        defineArrayMember({type: 'hero'}),
        defineArrayMember({type: 'textSection'}),
        defineArrayMember({type: 'imageAndText'}),
        defineArrayMember({type: 'cardGrid'}),
        defineArrayMember({type: 'eventsSection'}),
        defineArrayMember({type: 'recurringEventsSection'}),
        defineArrayMember({type: 'upcomingEventsSection'}),
        defineArrayMember({type: 'faqList'}),
      ],
    }),
    defineField({
      name: 'seoTitle',
      title: 'Söktitel',
      type: 'string',
      group: 'seo',
      description:
        'Valfri titel för webbläsarfliken, sökresultat och länkförhandsvisningar. Sidans namn används om fältet lämnas tomt.',
    }),
    defineField({
      name: 'seoDescription',
      title: 'Sökbeskrivning',
      type: 'text',
      rows: 3,
      group: 'seo',
      description:
        'Valfri beskrivning för sökresultat och länkförhandsvisningar. Ersätter Kort sammanfattning om den fylls i.',
    }),
    defineField({
      name: 'shareImage',
      title: 'Bild för delning',
      type: 'image',
      options: {hotspot: true},
      group: 'seo',
      description: 'Bilden visas när sidan delas i sociala medier eller meddelandeappar.',
    }),
  ],
  preview: {select: {title: 'title', subtitle: 'slug.current'}},
})
