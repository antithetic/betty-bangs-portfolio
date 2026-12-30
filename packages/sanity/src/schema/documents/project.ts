import {defineField, defineType, defineArrayMember} from 'sanity'
import {dateFields} from '../common/dateFields'

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'slug',
      title: 'Website Path',
      type: 'slug',
      options: {
        source: 'title',
      },
      validation: (Rule) => Rule.required(),
    }),

    ...dateFields(),

    defineField({
      name: 'description',
      title: 'Description',
      description: 'A brief description of the project',
      type: 'text',
      rows: 3,
      validation: (Rule) =>
        Rule.required()
          .min(10)
          .max(500)
          .error('Description must be between 10 and 500 characters'),
    }),

    defineField({
      name: 'Venue',
      title: 'Venue/Location',
      description: 'Venue or Location of this project',
      type: 'string',
    }),

    defineField({
      name: 'location',
      title: 'City, State, Country',
      description: 'Where did this project take place',
      type: 'string',
    }),

    defineField({
      name: 'type',
      title: 'Project Type',
      type: 'string',
    }),

    defineField({
      title: 'Tags',
      name: 'tags',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {
        layout: 'tags',
      },
    }),
  ],
})
