import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'bk7trcx2',
    dataset: 'production',
  },
  deployment: {
    appId: 'jcam8bzx61s87vno8g5zoc4i',
    autoUpdates: true,
  },
})
