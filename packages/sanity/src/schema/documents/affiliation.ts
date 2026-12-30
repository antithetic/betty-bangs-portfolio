import {defineType, defineField} from 'sanity'
import {AFFILIATION_ENTITY_TYPES} from '../common/definitions'
import {SchemaIcon} from '@sanity/icons/Schema'

/**
 * Represents an organization, business, gallery, institution,
 * venue, or other entity associated with Betty's work.
 */
export const affiliation = defineType({
  name: 'affiliation',
  title: 'Affiliation',
  type: 'document',
  icon: SchemaIcon,

  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description:
        'Name of the organization, business, gallery, institution, venue, or other entity.',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'Unique URL-friendly identifier for this affiliation.',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'entityType',
      title: 'Entity Type',
      type: 'string',
      description: 'Select the type of organization or entity.',
      options: {
        list: [...AFFILIATION_ENTITY_TYPES],
        layout: 'dropdown',
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'website',
      title: 'Website',
      type: 'url',
      description: 'Official website or online presence.',
    }),

    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Brief description of the organization or entity.',
    }),

    defineField({
      name: 'image',
      title: 'Logo / Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      description: 'Logo, photograph, or representative image.',
    }),
  ],

  preview: {
    select: {
      title: 'name',
      media: 'image',
    },
    prepare({title, media}) {
      return {
        title: title || 'Unnamed collaborator',
        media: media || SchemaIcon,
      }
    },
  },
})
