import type {StructureResolver} from 'sanity/structure'

const explicitlyListedTypes = ['siteSettings', 'page', 'event', 'recurringEvent']

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Norrköping Vineyard')
    .items([
      S.listItem()
        .title('Webbplatsinställningar')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Webbplatsinställningar'),
        ),
      S.divider(),
      S.documentTypeListItem('page').title('Sidor'),
      S.documentTypeListItem('recurringEvent').title('Återkommande samlingar'),
      S.documentTypeListItem('event').title('Engångsevenemang'),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => !explicitlyListedTypes.includes(item.getId() as string),
      ),
    ])
