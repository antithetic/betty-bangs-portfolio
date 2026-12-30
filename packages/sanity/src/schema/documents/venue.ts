import {MarkerIcon} from '@sanity/icons/Marker'
import {defineField, defineType} from 'sanity'

import {coverImageField} from '../common/coverImageField'
import {VENUE_FIELD_GROUPS} from '../common/definitions'
import {socialLinksField} from '../common/socialLinksField'

/**
 * A reusable physical venue or location.
 *
 * Venues can be referenced by multiple projects and other documents.
 */
export const venue = defineType({
  name: 'venue',
  title: 'Venue',
  type: 'document',
  icon: MarkerIcon,
  groups: VENUE_FIELD_GROUPS,

  fields: [
    defineField({
      name: 'name',
      title: 'Venue Name',
      type: 'string',
      description: 'The official or commonly recognized name of the venue.',
      group: 'details',
      validation: (Rule) => Rule.required().max(120),
    }),

    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'The unique URL-friendly identifier for this venue.',
      group: 'details',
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
      description: 'A brief description of the venue.',
      group: 'editorial',
    }),

    defineField({
      name: 'address',
      title: 'Street Address',
      type: 'string',
      description: 'The physical street address of the venue, if applicable.',
      group: 'location',
    }),

    defineField({
      name: 'city',
      title: 'City',
      type: 'string',
      group: 'location',
    }),

    defineField({
      name: 'region',
      title: 'State / Region',
      type: 'string',
      description: 'The state, province, or region.',
      group: 'location',
    }),

    defineField({
      name: 'country',
      title: 'Country',
      type: 'string',
      group: 'location',
    }),

    defineField({
      name: 'website',
      title: 'Website',
      type: 'url',
      group: 'details',
    }),

    socialLinksField({
      title: 'Online Presence',
      description: 'Add social profiles and relevant websites.',
      group: 'details',
    }),

    coverImageField({
      name: 'image',
      title: 'Venue Image',
      description: 'An image representing this venue.',
      group: 'media',
    }),
  ],

  preview: {
    select: {
      title: 'name',
      city: 'city',
      region: 'region',
      country: 'country',
      media: 'image',
    },
    prepare({title, city, region, country, media}) {
      const location = [city, region, country].filter(Boolean).join(', ')

      return {
        title: title || 'Unnamed venue',
        subtitle: location || 'Location not specified',
        media,
      }
    },
  },
})
