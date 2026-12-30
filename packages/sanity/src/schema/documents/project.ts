import {defineField, defineType, defineArrayMember} from 'sanity'
import {ClipboardImageIcon} from '@sanity/icons/ClipboardImage'
import {dateFields} from '../common/dateFields'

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

    defineField({
      name: 'categories',
      title: 'Project Types',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'category'}],
          options: {
            filter: () => ({
              filter: 'isActive == true',
            }),
          },
        }),
      ],
      description:
        'Select one or more categories that describe the type of work, activity, or presentation represented by this project. Only active categories are available. Use the shared Category list to keep classifications consistent across the website.',
    }),

    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'tag'}],
          options: {
            filter: () => ({
              filter: 'isActive == true',
            }),
          },
        }),
      ],
      description:
        'Select one or more tags that describe the project’s themes, subjects, communities, or ideas. Only active tags are available. Use existing tags whenever possible and avoid selecting tags that are not meaningfully relevant.',
    }),
  ],
})
