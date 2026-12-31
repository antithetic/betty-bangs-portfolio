import {ClipboardImageIcon} from '@sanity/icons/ClipboardImage'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {affiliationsField} from '../common/affiliationsField'
import {categoryReferenceField} from '../common/categoryReferenceField'
import {collaborationTypeField} from '../common/collaborationTypeField'
import {collaboratorsField} from '../common/collaboratorsField'
import {contentField} from '../common/contentField'
import {coverImageField} from '../common/coverImageField'
import {dateFields} from '../common/dateFields'
import {PROJECT_FIELD_GROUPS, STATUS_OPTIONS} from '../common/definitions'
import {imageGalleryField} from '../common/imageGalleryField'
import {rolesField} from '../common/rolesField'
import {seoField} from '../common/seoField'
import {socialLinksField} from '../common/socialLinksField'
import {statusField} from '../common/statusField'
import {tagReferenceField} from '../common/tagReferenceField'
import {visibilityField} from '../common/visibilityField'

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  icon: ClipboardImageIcon,
  groups: PROJECT_FIELD_GROUPS,
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      group: 'details',
      description:
        'Enter the name of the project as it should appear on the website. Keep it concise, clear, and recognizable. Maximum 120 characters.',
      validation: (Rule) => Rule.required().max(120),
    }),

    defineField({
      name: 'slug',
      title: 'Website Path',
      type: 'slug',
      group: 'details',
      description:
        'The unique URL-friendly path for this project. Select Generate to create it from the project title. You can edit it manually if needed. Avoid changing it after the project has been published.',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    ...dateFields({
      group: 'details',
    }),

    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      group: 'editorial',
      description:
        'Write a concise overview of the project. Explain what it is, its purpose, and any important context that helps visitors understand the work. This description should be suitable for display on the website.',
      validation: (Rule) =>
        Rule.required()
          .min(10)
          .max(500)
          .error('A description of 10 to 500 characters is required.'),
    }),

    defineField({
      name: 'venues',
      title: 'Venues',
      type: 'array',
      group: 'details',
      description:
        'Select where this project took place. If there is no venue to select, leave this empty and use Location instead.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'venue'}]})],
      hidden: ({document, value}) =>
        !value?.length && Boolean(document?.location),
      validation: (Rule) =>
        Rule.unique().custom((venues, context) =>
          venues?.length && context.document?.location
            ? 'Use either Venues or Location, not both.'
            : true,
        ),
    }),

    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      group: 'details',
      description:
        'Use only when there is no venue. Enter the city, state or region, and country. For example: San Diego, California, USA.',
      hidden: ({document, value}) =>
        !value && Array.isArray(document?.venues) && document.venues.length > 0,
      validation: (Rule) =>
        Rule.custom((location, context) => {
          const venues = context.document?.venues
          return location && Array.isArray(venues) && venues.length
            ? 'Use either Venues or Location, not both.'
            : true
        }),
    }),

    categoryReferenceField({
      title: 'Project Types',
      group: 'details',
      description:
        'Select one or more categories that describe the type of work, activity, or presentation represented by this project. Use the shared Category list to keep classifications consistent across the website.',
    }),

    /** Tags describing the artwork's themes and subject matter. */
    tagReferenceField({
      title: 'Artwork Tags',
      group: 'details',
      description:
        'Select tags that describe this artwork, its themes, subject matter, style, and cultural relevance. Use existing tags whenever possible and avoid selecting tags that are not meaningfully relevant.',
    }),

    statusField({
      title: 'Project Status',
      description:
        'Track the editorial progress of this project from initial development through completion or archival.',
      group: 'publishing',
    }),

    defineField({
      name: 'isFeatured',
      title: 'Featured Project',
      type: 'boolean',
      group: 'publishing',
      description:
        'Highlight this project in featured sections of the portfolio.',
      initialValue: false,
    }),

    visibilityField({
      title: 'Project Visibility?',
      group: 'publishing',
      description:
        'When enabled, this project appears on the public-facing portfolio website. Public projects must also be published in Sanity.',
    }),

    rolesField({
      title: "Betty's Roles",
      description:
        'Select your creative, organizational, curatorial, or leadership roles in this project.',
      group: 'people',
    }),

    collaborationTypeField({
      title: 'Project Collaboration',
      group: 'people',
    }),

    collaboratorsField({
      title: 'Project collaborators',
      group: 'people',
    }),

    contentField({
      title: 'Project Story',
      description:
        "Explore the project's concept, creative process, inspiration, and significance. Describe the ideas behind the work, how it was developed, the materials or techniques involved, and the impact or meaning it holds for the artist, collaborators, or community.",
      group: 'editorial',
    }),

    affiliationsField({
      group: 'people',
    }),

    coverImageField({
      group: 'media',
    }),

    imageGalleryField({
      group: 'media',
    }),

    socialLinksField({
      title: 'Online Presence',
      description:
        'Explore this project online through its social media links, websites, articles, and other relevant digital platforms.',
      group: 'details',
    }),

    /** Search and social sharing overrides. */
    seoField(),
  ],

  preview: {
    select: {
      title: 'title',
      date: 'date',
      dateSpecificity: 'dateSpecificity',

      // Select individual category references
      category0: 'categories.0.title',
      category1: 'categories.1.title',
      category2: 'categories.2.title',

      coverImage: 'coverImage',
      isFeatured: 'isFeatured',
      status: 'status',
    },

    prepare({
      title,
      date,
      dateSpecificity = 'day',
      category0,
      category1,
      category2,
      coverImage,
      isFeatured,
      status,
    }) {
      const formattedDate = date
        ? new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            ...(dateSpecificity !== 'year' && {
              month: 'short',
            }),
            ...(dateSpecificity === 'day' && {
              day: 'numeric',
            }),
            timeZone: 'UTC',
          }).format(new Date(`${date}T00:00:00Z`))
        : undefined

      const categoryTitles = [category0, category1, category2].filter(Boolean)

      const statusTitle = STATUS_OPTIONS.find(
        (option) => option.value === status,
      )?.title

      const subtitle = [formattedDate, categoryTitles.join(', '), statusTitle]
        .filter(Boolean)
        .join(' · ')

      return {
        title: `${title || 'Untitled Project'}${isFeatured ? ' ★' : ''}`,
        subtitle,
        media: coverImage || ClipboardImageIcon,
      }
    },
  },
})
