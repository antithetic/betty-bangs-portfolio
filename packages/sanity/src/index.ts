import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {media} from 'sanity-plugin-media'

import {schemaTypes} from './schema'
import {SINGLETON_TYPES} from './schema/common/definitions'
import {structure} from './structure'

const isDev = process.env.NODE_ENV !== 'production'

export const sanityConfig = defineConfig({
  name: 'default',
  title: 'Betty Bangs',

  projectId: '4x762fub',
  dataset: 'production',

  // plugins: [structureTool({structure}), media(), visionTool()],
  plugins: isDev
    ? [structureTool({structure}), visionTool(), media()]
    : [structureTool({structure}), media()],

  schema: {
    types: schemaTypes,
  },

  document: {
    /** Prevents singletons from being duplicated, deleted or unpublished. */
    actions: (actions, {schemaType}) =>
      SINGLETON_TYPES.includes(schemaType)
        ? actions.filter(
            ({action}) =>
              action &&
              ['publish', 'discardChanges', 'restore'].includes(action),
          )
        : actions,

    /** Removes singletons from the "create new" menus. */
    newDocumentOptions: (options) =>
      options.filter((option) => !SINGLETON_TYPES.includes(option.templateId)),
  },
})
