import {defineType, defineField} from 'sanity'
import {AFFILIATION_ENTITY_TYPES} from '../common/definitions'
import {SchemaIcon} from '@sanity/icons/Schema'

import {socialLinksField} from '../common/socialLinksField'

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
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Brief description of the organization or entity.',
    }),

    defineField({
      name: 'location',
      title: 'Location',
      description: 'The city, state, province, or region, if any.',
      type: 'string',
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

    socialLinksField({
      title: 'Online Presence',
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
      entityType: 'entityType',
      location: 'location',
      media: 'image',
    },
    prepare({title, entityType, location, media}) {
      // show the label (e.g. "Gallery") instead of the stored value ("gallery")
      const entityTitle =
        AFFILIATION_ENTITY_TYPES.find((option) => option.value === entityType)
          ?.title || entityType

      const subtitle = [entityTitle, location].filter(Boolean).join(' · ')

      return {
        title: title || 'Unnamed affiliation',
        subtitle: subtitle || undefined,
        media: media || SchemaIcon,
      }
    },
  },
})
