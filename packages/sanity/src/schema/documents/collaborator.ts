import {defineType, defineField} from 'sanity'
import {UserIcon} from '@sanity/icons/User'
import {rolesField} from '../common/rolesField'

export const collaborator = defineType({
  name: 'collaborator',
  title: 'Collaborator',
  type: 'document',
  icon: UserIcon,

  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description:
        'Full name of the collaborating artist, organizer, organization, collective, or contributor.',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'Unique URL-friendly identifier for this collaborator.',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'type',
      title: 'Collaborator Type',
      type: 'string',
      description: 'Identify the kind of collaborator.',
      options: {
        list: [
          {title: 'Individual', value: 'individual'},
          {title: 'Organization', value: 'organization'},
          {title: 'Collective', value: 'collective'},
          {title: 'Business', value: 'business'},
          {title: 'Other', value: 'other'},
        ],
        layout: 'radio',
      },
      initialValue: 'individual',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'affiliation',
      title: 'Affiliation',
      type: 'string',
      description:
        'Organization, collective, or group this collaborator is associated with.',
    }),

    defineField({
      name: 'website',
      title: 'Website',
      type: 'url',
      description: 'Website or portfolio URL for this collaborator.',
    }),

    defineField({
      name: 'bio',
      title: 'Biography',
      type: 'text',
      rows: 4,
      description: 'A short biography or description of this collaborator.',
    }),

    rolesField({
      title: 'General Roles',
      description:
        'Select general creative, organizational, curatorial, or leadership roles.',
    }),

    defineField({
      name: 'image',
      title: 'Profile Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      description: 'Portrait, logo, or representative image.',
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
        media: media || UserIcon,
      }
    },
  },
})
