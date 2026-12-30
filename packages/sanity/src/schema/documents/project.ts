import {defineField, defineType} from 'sanity'
import {ClipboardImageIcon} from '@sanity/icons/ClipboardImage'

import {affiliationsField} from '../common/affiliationsField'
import {categoryReferenceField} from '../common/categoryReferenceField'
import {collaboratorsField} from '../common/collaboratosrField'
import {collaborationTypeField} from '../common/collaborationTypeField'
import {dateFields} from '../common/dateFields'
import {tagReferenceField} from '../common/tagReferenceField'
import {rolesField} from '../common/rolesField'
import {statusField} from '../common/statusField'
import {visibilityField} from '../common/visibilityField'
import {contentField} from '../common/contentField'

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  icon: ClipboardImageIcon,

  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      description:
        'Enter the name of the project as it should appear on the website. Keep it concise, clear, and recognizable. Maximum 120 characters.',
      validation: (Rule) => Rule.required().max(120),
    }),

    defineField({
      name: 'slug',
      title: 'Website Path',
      type: 'slug',
      description:
        'The unique URL-friendly path for this project. Select Generate to create it from the project title. You can edit it manually if needed. Avoid changing it after the project has been published.',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    ...dateFields(),

    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description:
        'Write a concise overview of the project. Explain what it is, its purpose, and any important context that helps visitors understand the work. This description should be suitable for display on the website.',
      validation: (Rule) =>
        Rule.required()
          .min(10)
          .max(500)
          .error('Description must be between 10 and 500 characters.'),
    }),

    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'string',
      description:
        'Enter the name of the venue, organization, or physical space where the project took place. Leave blank if the project does not have a specific venue.',
    }),

    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description:
        'Enter the city, state or region, and country where the project took place. For example: San Diego, California, USA.',
    }),

    categoryReferenceField({
      title: 'Project Types',
      description:
        'Select one or more categories that describe the type of work, activity, or presentation represented by this project. Use the shared Category list to keep classifications consistent across the website.',
    }),

    tagReferenceField({
      title: 'Project Tags',
      description:
        'Select tags that describe this project, its themes, subject matter, and cultural relevance. Use existing tags whenever possible and avoid selecting tags that are not meaningfully relevant.',
    }),
    statusField({
      title: 'Project Status',
      description:
        'Track the editorial progress of this project from initial development through completion or archival.',
    }),
    defineField({
      name: 'isFeatured',
      title: 'Featured Project',
      type: 'boolean',
      description:
        'Highlight this project in featured sections of the portfolio.',
      initialValue: false,
    }),

    visibilityField({
      title: 'Project Visibility?',
      description:
        'When enabled, this project appears on the public-facing portfolio website. Public projects must also be published in Sanity.',
    }),

    rolesField({
      title: "Betty's Roles",
      description:
        'Select your creative, organizational, curatorial, or leadership roles in this project.',
    }),

    collaborationTypeField({
      title: 'Project Collaboration',
    }),

    collaboratorsField({
      title: 'Project collaborators',
    }),

    contentField({
      title: 'Project Story',
      description:
        'Describe the concept, creative process, and significance of this project.',
    }),

    affiliationsField(),
  ],
})
