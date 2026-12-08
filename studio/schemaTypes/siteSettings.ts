import {defineArrayMember, defineField, defineType} from 'sanity'

const navigationLinkFields = [
  defineField({
    name: 'label',
    title: 'Länktext',
    type: 'string',
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: 'page',
    title: 'Sida',
    type: 'reference',
    to: [{type: 'page'}],
    options: {disableNew: true},
    validation: (rule) => rule.required().error('Välj en sida på webbplatsen'),
  }),
  defineField({
    name: 'url',
    title: 'Tidigare extern webbadress',
    type: 'url',
    readOnly: true,
    hidden: ({value}) => value === undefined,
    deprecated: {
      reason:
        'Menyn kan bara länka till sidor på webbplatsen. Välj en sida; den tidigare webbadressen används inte längre.',
    },
  }),
  defineField({
    name: 'openInNewTab',
    title: 'Tidigare inställning för ny flik',
    type: 'boolean',
    readOnly: true,
    hidden: ({value}) => value === undefined,
    deprecated: {reason: 'Menylänkar till interna sidor öppnas i samma flik.'},
  }),
]

export const navigationItem = defineType({
  name: 'navigationItem',
  title: 'Menylänk',
  type: 'object',
  fields: [
    ...navigationLinkFields,
    defineField({
      name: 'children',
      title: 'Undermenylänkar',
      type: 'array',
      of: [
        defineArrayMember({
          // Preserve the stored submenu _type while restricting its fields to internal links.
          name: 'link',
          title: 'Menylänk',
          type: 'object',
          fields: navigationLinkFields,
          preview: {select: {title: 'label'}},
        }),
      ],
    }),
  ],
  preview: {select: {title: 'label'}},
})

export const footerColumn = defineType({
  name: 'footerColumn',
  title: 'Sidfotskolumn',
  type: 'object',
  fields: [
    defineField({name: 'heading', title: 'Rubrik', type: 'string'}),
    defineField({
      name: 'links',
      title: 'Länkar',
      type: 'array',
      of: [defineArrayMember({type: 'link'})],
    }),
  ],
  preview: {select: {title: 'heading'}, prepare: ({title}) => ({title: title || 'Sidfotskolumn'})},
})

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Webbplatsinställningar',
  type: 'document',
  groups: [
    {name: 'general', title: 'Allmänt', default: true},
    {name: 'navigation', title: 'Huvudmeny'},
    {name: 'footer', title: 'Sidfot'},
  ],
  fields: [
    defineField({name: 'siteName', title: 'Församlingens namn', type: 'string', group: 'general'}),
    defineField({
      name: 'logo',
      title: 'Logotyp',
      type: 'image',
      group: 'general',
      description: 'Visas i sidhuvudet. Församlingens namn visas om ingen logotyp är vald.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Bildbeskrivning',
          type: 'string',
          description: 'Församlingens namn används om fältet lämnas tomt.',
        }),
      ],
    }),
    defineField({
      name: 'navigation',
      title: 'Huvudmeny',
      type: 'array',
      group: 'navigation',
      of: [defineArrayMember({type: 'navigationItem'})],
    }),
    defineField({name: 'footer', title: 'Sidfot', type: 'footerSettings', group: 'footer'}),
    // Keep legacy data defined until the footer migration and frontend rollout are complete.
    defineField({
      name: 'footerIntro',
      title: 'Tidigare text i sidfoten',
      type: 'text',
      rows: 3,
      group: 'footer',
      readOnly: true,
      hidden: ({value, document}) => value === undefined || Boolean(document?.footer),
      deprecated: {
        reason: 'Flyttas till Sidfot → Text i sidfoten med migreringen footer-settings.',
      },
    }),
    defineField({
      name: 'footerColumns',
      title: 'Länkkolumner i sidfoten',
      type: 'array',
      of: [defineArrayMember({type: 'footerColumn'})],
      group: 'footer',
      readOnly: true,
      hidden: ({value, document}) => value === undefined || Boolean(document?.footer),
      deprecated: {reason: 'Flyttas till Sidfot → Länkkolumner med migreringen footer-settings.'},
    }),
    defineField({
      name: 'address',
      title: 'Tidigare adress',
      type: 'text',
      rows: 3,
      group: 'footer',
      readOnly: true,
      hidden: ({value, document}) => value === undefined || Boolean(document?.footer),
      deprecated: {reason: 'Flyttas till Sidfot → Adress med migreringen footer-settings.'},
    }),
    defineField({
      name: 'email',
      title: 'E-postadress',
      type: 'string',
      validation: (rule) => rule.email(),
      group: 'footer',
      readOnly: true,
      hidden: ({value, document}) => value === undefined || Boolean(document?.footer),
      deprecated: {reason: 'Flyttas till Sidfot → E-postadress med migreringen footer-settings.'},
    }),
    defineField({
      name: 'phone',
      title: 'Tidigare telefonnummer',
      type: 'string',
      group: 'footer',
      readOnly: true,
      hidden: ({value, document}) => value === undefined || Boolean(document?.footer),
      deprecated: {reason: 'Flyttas till Sidfot → Telefonnummer med migreringen footer-settings.'},
    }),
    defineField({
      name: 'copyright',
      title: 'Tidigare upphovsrättstext',
      type: 'string',
      group: 'footer',
      readOnly: true,
      hidden: ({value, document}) => value === undefined || Boolean(document?.footer),
      deprecated: {
        reason: 'Flyttas till Sidfot → Upphovsrättstext med migreringen footer-settings.',
      },
    }),
  ],
})
