import {defineCliConfig} from 'sanity/cli'
import {dataset, projectId} from './environment'

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
  deployment: {
    appId: process.env.SANITY_STUDIO_APP_ID?.trim() || undefined,
    autoUpdates: true,
  },
})
