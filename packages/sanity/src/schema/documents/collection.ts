import {TiersIcon} from '@sanity/icons/Tiers'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {COLLECTION_FIELD_GROUPS, COLLECTION_TYPES} from '../common/definitions'
import {socialLinksField} from '../common/socialLinksField'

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
        'Optional. One to three sentences telling visitors what they’ll find in this collection.',
    }),

    defineField({
      name: 'isActive',
      title: 'Active',
      type: 'boolean',
      group: ['details', 'publishing'],
      initialValue: true,
      description:
        'Turn on to show this collection on the website. Turn off to hide it. The projects inside it are not deleted or changed.',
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

    defineField({
      name: 'projects',
      title: 'Projects',
      type: 'array',
      group: 'projects',
      description:
        'Click "Add item" to choose existing projects. Drag to reorder them; this sets their display order. Each project can be added only once.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'project'}]})],
      validation: (Rule) => Rule.unique(),
    }),

    socialLinksField({
      title: 'Relevant Links',
      group: 'details',
      description:
        'Optional. Add links related to this collection as a whole, such as exhibition pages, press coverage, publications, or client websites. Links about a single project belong on that project.',
    }),

    /** Search and social sharing overrides. */
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],

  preview: {
    select: {
      title: 'title',
      collectionType: 'collectionType',
      projects: 'projects',
      media: 'coverImage',
      isActive: 'isActive',
    },
    prepare({title, collectionType, projects, media, isActive}) {
      const typeTitle = COLLECTION_TYPES.find(
        (option) => option.value === collectionType,
      )?.title
      const count = Object.keys(projects || {}).length
      const countText = `${count} ${count === 1 ? 'Project' : 'Projects'}`
      const status = isActive === false ? '○' : '●'

      return {
        title: `${status} ${title || 'Untitled collection'}`,
        subtitle: [countText, typeTitle].filter(Boolean).join(' · '),
        media: media || TiersIcon,
      }
    },
  },
})
