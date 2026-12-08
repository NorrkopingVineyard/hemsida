import {card, cardGrid} from './blocks/cardGrid'
import {eventsSection, recurringEventsSection, upcomingEventsSection} from './blocks/eventSections'
import {faqItem, faqList} from './blocks/faqList'
import {hero} from './blocks/hero'
import {imageAndText} from './blocks/imageAndText'
import {textSection} from './blocks/textSection'
import {oneOffEvent} from './oneOffEvent'
import {footerSettings} from './objects/footerSettings'
import {link} from './objects/link'
import {richText} from './objects/richText'
import {page} from './page'
import {recurringEvent} from './recurringEvent'
import {footerColumn, navigationItem, siteSettings} from './siteSettings'

export const schemaTypes = [
  page,
  siteSettings,
  oneOffEvent,
  recurringEvent,
  link,
  richText,
  hero,
  textSection,
  imageAndText,
  card,
  cardGrid,
  eventsSection,
  recurringEventsSection,
  upcomingEventsSection,
  faqItem,
  faqList,
  navigationItem,
  footerColumn,
  footerSettings,
]
