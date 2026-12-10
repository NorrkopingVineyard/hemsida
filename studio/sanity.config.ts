import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {presentationTool} from 'sanity/presentation'
import {resolve} from './presentation'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'
import {dataset, previewOrigin, projectId} from './environment'

export default defineConfig({
  name: 'default',
  title: 'Norrköping Vineyard',

  projectId,
  dataset,

  plugins: [
    structureTool({structure}),
    presentationTool({
      title: 'Visuell redigering',
      resolve,
      previewUrl: {
        origin: previewOrigin,
        previewMode: {enable: '/preview/enable', disable: '/preview/disable'},
      },
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
