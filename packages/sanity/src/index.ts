import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {media} from 'sanity-plugin-media'

import {schemaTypes} from './schema'
import {structure} from './structure'

export const sanityConfig = defineConfig({
  name: 'default',
  title: 'Betty Bangs',

  projectId: '4x762fub',
  dataset: 'production',

  plugins: [structureTool({structure}), media(), visionTool()],

  schema: {
    types: schemaTypes,
  },

  document: {
    /** Prevents the profile from being duplicated, deleted or unpublished. */
    actions: (actions, {schemaType}) =>
      schemaType === 'profile'
        ? actions.filter(
            ({action}) =>
              action &&
              ['publish', 'discardChanges', 'restore'].includes(action),
          )
        : actions,

    /** Removes the profile from the "create new" menus. */
    newDocumentOptions: (options) =>
      options.filter((option) => option.templateId !== 'profile'),
  },
})
