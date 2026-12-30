import {UserIcon} from '@sanity/icons/User'
import {defineField, defineType} from 'sanity'

import {affiliationsField} from '../common/affiliationsField'
import {ROLE_OPTIONS} from '../common/definitions'
import {rolesField} from '../common/rolesField'
import {socialLinksField} from '../common/socialLinksField'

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
      name: 'bio',
      title: 'Biography',
      type: 'text',
      rows: 3,
      description: 'A short biography or description of this collaborator.',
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

    rolesField({
      title: 'General Roles',
      description:
        'Select general creative, organizational, curatorial, or leadership roles.',
    }),

    affiliationsField({
      title: 'Affiliations',
      description:
        'Add organizations, collectives, galleries, businesses, and other entities this collaborator is associated with.',
    }),
    defineField({
      name: 'website',
      title: 'Website',
      type: 'url',
      description: 'Website or portfolio URL for this collaborator.',
    }),
    socialLinksField({
      title: 'Online Presence',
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
      roles: 'roles',
      affiliations: 'affiliations',
      // adjust these paths to match affiliationsField (see below)
      affiliation0: 'affiliations.0.affiliation.name',
      affiliation1: 'affiliations.1.affiliation.name',
      affiliation2: 'affiliations.2.affiliation.name',
    },

    prepare({
      title,
      media,
      roles,
      affiliations,
      affiliation0,
      affiliation1,
      affiliation2,
    }) {
      const roleTitles = (roles || [])
        .map(
          (role: string) =>
            ROLE_OPTIONS.find((option) => option.value === role)?.title || role,
        )
        .filter(Boolean)

      const total = Array.isArray(affiliations) ? affiliations.length : 0
      const names = [affiliation0, affiliation1, affiliation2].filter(Boolean)
      const remaining = total - names.length

      let affiliationText: string | undefined
      if (names.length) {
        affiliationText =
          names.join(', ') + (remaining > 0 ? ` +${remaining} more` : '')
      } else if (total) {
        // fallback if the name paths don't match your schema
        affiliationText = `${total} ${total === 1 ? 'Affiliation' : 'Affiliations'}`
      }

      const subtitle = [affiliationText, roleTitles.join(', ')]
        .filter(Boolean)
        .join(' · ')

      return {
        title: title || 'Unnamed collaborator',
        subtitle: subtitle || undefined,
        media: media || UserIcon,
      }
    },
  },
})
