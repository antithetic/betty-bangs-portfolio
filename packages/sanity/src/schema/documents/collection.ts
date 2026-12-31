import {TiersIcon} from '@sanity/icons/Tiers'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {COLLECTION_FIELD_GROUPS, COLLECTION_TYPES} from '../common/definitions'
import {seoField} from '../common/seoField'
import {socialLinksField} from '../common/socialLinksField'
import {visibilityField} from '../common/visibilityField'

/**
 * A curated grouping of projects, organized by medium,
 * context, era, series, or theme.
 */
export const collection = defineType({
  name: 'collection',
  title: 'Collection',
  type: 'document',
  icon: TiersIcon,
  groups: COLLECTION_FIELD_GROUPS,

  description:
    'A folder that groups related projects so visitors can browse the portfolio easily.',

  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'details',
      description:
        'The name visitors will see. Keep it short and clear, such as "Photography", "Client Work", or "2025–2026 Works".',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'details',
      description:
        'The web address ending for this collection. Click "Generate" after entering a title. Avoid changing it after publishing, because existing links may stop working.',
      options: {source: 'title', maxLength: 96},
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'collectionType',
      title: 'Grouped By',
      type: 'string',
      group: 'details',
      description:
        'What do these projects have in common? Medium / Discipline: the kind of work, such as painting or photography. Context / Purpose: why it was made, such as client, personal, or exhibition work. Era: when it was made. Series / Theme: a shared series or idea.',
      options: {list: [...COLLECTION_TYPES], layout: 'radio'},
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      group: ['details', 'projects'],
      description:
        'One to three sentences telling visitors what they’ll find in this collection.',
    }),

    /** Whether the collection is shown on the website. */
    visibilityField({
      title: 'Show on Website',
      description:
        'Turn on to show this collection on the website. Turn off to hide it. The items inside it are not deleted or changed.',
      group: 'details',
    }),

    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      group: 'media',
      options: {hotspot: true},
      description:
        'Optional. The image that represents this collection. After uploading, use the crop tool to keep the important part in view.',
    }),

    /** Projects and artworks, in display order. */
    defineField({
      name: 'selectedContent',
      title: 'Selected Content',
      type: 'array',
      group: 'projects',
      description:
        'Here is your chance to curate this collection. Add projects or artworks, music or events, then drag to set their display order. Tip: refer to the description to refresh your inspiraton.',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [
            {type: 'project'},
            {type: 'artwork'},
            {type: 'recording'},
            {type: 'event'},
          ],
        }),
      ],
      validation: (Rule) => Rule.unique(),
    }),

    socialLinksField({
      title: 'Relevant Links',
      group: 'details',
      description:
        'Optional. Add links related to this collection as a whole, such as exhibition pages, press coverage, publications, or client websites. Links about a single project belong on that project.',
    }),

    /** Search and social sharing overrides. */
    seoField(),
  ],

  /** List preview showing active status, item count and grouping. */
  preview: {
    select: {
      title: 'title',
      collectionType: 'collectionType',
      projects: 'selectedContent',
      media: 'coverImage',
      isPublic: 'isPublic',
    },
    prepare({title, collectionType, projects, media, isPublic}) {
      const typeTitle = COLLECTION_TYPES.find(
        (option) => option.value === collectionType,
      )?.title
      const count = Object.keys(projects || {}).length
      const countText = `${count} ${count === 1 ? 'Item' : 'Items'}`
      const status = isPublic ? '●' : '○'

      return {
        title: `${status} ${title || 'Untitled collection'}`,
        subtitle: [countText, typeTitle].filter(Boolean).join(' · '),
        media: media || TiersIcon,
      }
    },
  },
})
