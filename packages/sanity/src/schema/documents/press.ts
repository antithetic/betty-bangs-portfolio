import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {PRESS_TYPES} from '../common/definitions'

/**
 * A piece of media coverage, such as an article or interview.
 */
export const press = defineType({
  name: 'press',
  title: 'Press',
  type: 'document',
  icon: DocumentTextIcon,

  fields: [
    /** Headline of the coverage. */
    defineField({
      name: 'title',
      title: 'Headline',
      type: 'string',
      description: 'The title of the article, interview or episode.',
      validation: (Rule) => Rule.required(),
    }),

    /** Who published it. */
    defineField({
      name: 'publication',
      title: 'Publication',
      type: 'string',
      description: 'The magazine, website, station or show.',
      validation: (Rule) => Rule.required(),
    }),

    /** Kind of coverage. */
    defineField({
      name: 'pressType',
      title: 'Type',
      type: 'string',
      options: {list: [...PRESS_TYPES], layout: 'dropdown'},
    }),

    /** Date of publication. */
    defineField({
      name: 'publishedDate',
      title: 'Published Date',
      type: 'date',
    }),

    /** Link to the original. */
    defineField({
      name: 'url',
      title: 'Link',
      type: 'url',
      description: 'Link to the original article or episode.',
    }),

    /** Short quotation from the coverage. */
    defineField({
      name: 'quote',
      title: 'Pull Quote',
      type: 'text',
      rows: 3,
      description:
        'Optional. A brief quote from the piece, not the whole article.',
      validation: (Rule) => Rule.max(250),
    }),

    /** Projects mentioned in the coverage. */
    defineField({
      name: 'projects',
      title: 'Related Projects',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'project'}]})],
      validation: (Rule) => Rule.unique(),
    }),
  ],

  orderings: [
    {
      title: 'Newest first',
      name: 'publishedDateDesc',
      by: [{field: 'publishedDate', direction: 'desc'}],
    },
  ],

  preview: {
    select: {title: 'title', publication: 'publication', date: 'publishedDate'},
    prepare({title, publication, date}) {
      return {
        title: title || 'Untitled press item',
        subtitle: [publication, date?.slice(0, 4)].filter(Boolean).join(' · '),
        media: DocumentTextIcon,
      }
    },
  },
})
