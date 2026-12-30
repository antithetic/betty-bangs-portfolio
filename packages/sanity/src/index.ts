import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {media} from 'sanity-plugin-media'

import {schemaTypes} from './schema'

export const sanityConfig = defineConfig({
  name: 'default',
  title: 'Betty Bangs',

  projectId: '4x762fub',
  dataset: 'production',

  plugins: [structureTool(), media(), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
