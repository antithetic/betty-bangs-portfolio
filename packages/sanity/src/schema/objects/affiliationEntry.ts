import {SchemaIcon} from '@sanity/icons/Schema'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {AFFILIATION_INVOLVEMENT_OPTIONS} from '../common/definitions'
import {AffiliationPreview} from '../components/AffiliationPreview'

/**
 * Represents an affiliation's involvement in a document.
 *
 * References a reusable affiliation document while storing
 * the specific nature and details of its involvement.
 */
export const affiliationEntry = defineType({
  name: 'affiliationEntry',
  title: 'Affiliation Entry',
  type: 'object',
  components: {
    preview: AffiliationPreview,
  },

  fields: [
    defineField({
      name: 'affiliation',
      title: 'Affiliation',
      type: 'reference',
      to: [{type: 'affiliation'}],
      description:
        'Select the organization, business, gallery, sponsor, venue, or other entity involved.',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'involvementType',
      title: 'Types of Involvement',
      type: 'array',
      description:
        'How did this entity participate in or support this document?',
      of: [
        defineArrayMember({
          type: 'string',
          options: {
            list: [...AFFILIATION_INVOLVEMENT_OPTIONS],
          },
        }),
      ],
    }),

    defineField({
      name: 'involvement',
      title: 'Involvement Details',
      type: 'text',
      rows: 3,
      description:
        'Explain how this entity helped develop, support, fund, host, organize, or bring this work to completion.',
    }),
  ],

  preview: {
    select: {
      title: 'affiliation.name',
      media: 'affiliation.image',
      involvementType: 'involvementType',
      involvement: 'involvement',
    },
    prepare({title, media, involvementType, involvement}) {
      const involvementTitles = (
        Array.isArray(involvementType) ? involvementType : []
      )
        .map(
          (type: string) =>
            AFFILIATION_INVOLVEMENT_OPTIONS.find(
              (option) => option.value === type,
            )?.title || type,
        )
        .filter(Boolean)

      return {
        title: title || 'Unnamed affiliation',
        subtitle: involvementTitles.join(', ') || undefined,
        media: media || SchemaIcon,
        description: involvement,
      }
    },
  },
})
