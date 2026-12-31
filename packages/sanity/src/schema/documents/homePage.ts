import {HomeIcon} from '@sanity/icons/Home'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {HOME_PAGE_FIELD_GROUPS} from '../common/definitions'
import {seoField} from '../common/seoField'

/**
 * Content for the website's home page.
 *
 * A singleton document with the ID `homePage`.
 */
export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  icon: HomeIcon,
  groups: HOME_PAGE_FIELD_GROUPS,

  fields: [
    /** Main heading at the top of the page. */
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      group: 'hero',
      description: 'The large heading visitors see first.',
      validation: (Rule) => Rule.required().max(80),
    }),

    /** Short text under the headline. */
    defineField({
      name: 'intro',
      title: 'Introduction',
      type: 'text',
      rows: 3,
      group: 'hero',
      description: 'Optional. One or two sentences under the headline.',
      validation: (Rule) => Rule.max(300),
    }),

    /** Main image at the top of the page. */
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      group: 'hero',
      description: 'The large image at the top of the home page.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
          description:
            'Briefly describe the image for people using screen readers.',
        }),
      ],
    }),
    /** Hand-picked public artworks, in display order. */
    defineField({
      name: 'featuredArtworks',
      title: 'Featured Artworks',
      type: 'array',
      group: 'featured',
      description:
        'Choose up to 6 artworks and drag to set their order. Only artworks shown on the website can be selected.',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'artwork'}],
          options: {filter: 'isPublic == true'},
        }),
      ],
      validation: (Rule) => Rule.unique().max(6),
    }),

    /** Hand-picked public projects, in display order. */
    defineField({
      name: 'featuredProjects',
      title: 'Featured Projects',
      type: 'array',
      group: 'featured',
      description:
        'Choose up to 6 projects and drag to set their order. Only projects shown on the website can be selected.',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'project'}],
          options: {filter: 'isPublic == true'},
        }),
      ],
      validation: (Rule) => Rule.unique().max(6),
    }),

    /** Hand-picked public collections, in display order. */
    defineField({
      name: 'featuredCollections',
      title: 'Featured Collections',
      type: 'array',
      group: 'featured',
      description:
        'Choose up to 3 collections and drag to set their order. Only collections shown on the website can be selected.',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'collection'}],
          options: {filter: 'isPublic == true'},
        }),
      ],
      validation: (Rule) => Rule.unique().max(3),
    }),

    /** Hand-picked press coverage. */
    defineField({
      name: 'featuredPress',
      title: 'Featured Press',
      type: 'array',
      group: 'featured',
      description: 'Optional. Choose up to 3 press items.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'press'}]})],
      validation: (Rule) => Rule.unique().max(3),
    }),

    /** Search and social sharing overrides. */
    seoField(),
  ],

  preview: {
    prepare() {
      return {title: 'Home Page'}
    },
  },
})
