import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {presentationTool} from 'sanity/presentation'
import {resolve} from './presentation'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'

export default defineConfig({
  name: 'default',
  title: 'Norrköping Vineyard',

  projectId: 'bk7trcx2',
  dataset: 'production',

  plugins: [
    structureTool({structure}),
    presentationTool({
      title: 'Visuell redigering',
      resolve,
      previewUrl: {
        origin: process.env.SANITY_STUDIO_PREVIEW_ORIGIN || 'http://127.0.0.1:5173',
        previewMode: {enable: '/preview/enable', disable: '/preview/disable'},
      },
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
