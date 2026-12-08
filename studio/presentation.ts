import {defineLocations, type PresentationPluginOptions} from 'sanity/presentation'

export const resolve: PresentationPluginOptions['resolve'] = {
  mainDocuments: [
    {route: '/', filter: '_type == "page" && slug.current == "/"'},
    {route: '/events/gatherings/:id', filter: '_type == "recurringEvent" && _id == $id'},
    {
      route: '/events/:slug',
      filter: '_type == "event" && (slug.current == $slug || _id == $slug)',
    },
    {route: '/:slug', filter: '_type == "page" && slug.current == $slug'},
  ],
  locations: {
    page: defineLocations({
      select: {title: 'title', slug: 'slug.current'},
      resolve: (doc) => ({
        locations: doc?.slug
          ? [{title: doc.title || 'Sida', href: doc.slug === '/' ? '/' : `/${doc.slug}`}]
          : [],
      }),
    }),
    event: defineLocations({
      select: {title: 'name', slug: 'slug.current', id: '_id'},
      resolve: (doc) => ({
        locations: doc?.id
          ? [{title: doc.title || 'Evenemang', href: `/events/${doc.slug || doc.id.replace(/^drafts\./, '')}`}]
          : [],
      }),
    }),
    recurringEvent: defineLocations({
      select: {title: 'name', id: '_id'},
      resolve: (doc) => ({
        locations: doc?.id
          ? [{title: doc.title || 'Samling', href: `/events/gatherings/${doc.id.replace(/^drafts\./, '')}`}]
          : [],
      }),
    }),
    siteSettings: defineLocations({
      locations: [{title: 'Hela webbplatsen', href: '/'}],
      message: 'Navigation och sidfot visas på alla sidor.',
    }),
  },
}
