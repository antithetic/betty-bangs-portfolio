import {UserIcon} from '@sanity/icons/User'
import {defineField, defineType} from 'sanity'

import {PROFILE_FIELD_GROUPS} from '../common/definitions'
import {rolesField} from '../common/rolesField'
import {socialLinksField} from '../common/socialLinksField'

/**
 * The artist's profile.
 *
 * A singleton document: only one should exist, with the ID `profile`.
 * The website uses it for the About page and other artist details.
 */
export const profile = defineType({
  name: 'profile',
  title: 'Artist Profile',
  type: 'document',
  icon: UserIcon,
  groups: PROFILE_FIELD_GROUPS,

  fields: [
    /** Public artist name. Required. */
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      group: 'basics',
      description: 'The artist name as it should appear on the website.',
      validation: (Rule) => Rule.required(),
    }),

    /** Main photo, with alternative text for accessibility. */
    defineField({
      name: 'portrait',
      title: 'Portrait',
      type: 'image',
      group: 'basics',
      description: 'The main photo of the artist.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
          description:
            'Briefly describe the photo for people using screen readers.',
        }),
      ],
    }),

    /** Brief introduction for use in smaller spaces. */
    defineField({
      name: 'shortBio',
      title: 'Short Bio',
      type: 'text',
      rows: 3,
      group: 'basics',
      description:
        'A one or two sentence introduction. Maximum 300 characters.',
      validation: (Rule) => Rule.max(300),
    }),

    /** Full biography as rich text. */
    defineField({
      name: 'biography',
      title: 'Biography',
      type: 'array',
      group: 'about',
      description: 'The full story shown on the About page.',
      of: [{type: 'block'}],
    }),

    /** The artist's statement about their work. */
    defineField({
      name: 'artistStatement',
      title: 'Artist Statement',
      type: 'text',
      rows: 6,
      group: 'about',
      description:
        'In the artist’s own words, what the work is about and why it matters.',
    }),

    /** Roles that describe the artist's overall practice. */
    rolesField({
      title: 'Roles',
      description: 'Select the roles that best describe the artist’s practice.',
      group: 'about',
    }),

    /** Where the artist is based. */
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      group: 'about',
      description: 'Where the artist is based, such as San Diego, California.',
    }),

    /** Public contact address. */
    defineField({
      name: 'email',
      title: 'Contact Email',
      type: 'string',
      group: 'contact',
      description: 'This address may be shown publicly on the website.',
      validation: (Rule) => Rule.email(),
    }),

    /** Social media profiles and other websites. */
    socialLinksField({
      title: 'Social & Website Links',
      description: 'Add social media profiles and other relevant websites.',
      group: 'contact',
    }),

    /** Downloadable CV in PDF format. */
    defineField({
      name: 'resume',
      title: 'CV / Résumé',
      type: 'file',
      group: 'contact',
      description: 'Optional. Upload a PDF that visitors can download.',
      options: {accept: '.pdf'},
    }),

    /** Search and social sharing overrides. */
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],

  preview: {
    select: {title: 'name', media: 'portrait'},
    prepare({title, media}) {
      return {
        title: title || 'Artist Profile',
        media: media || UserIcon,
      }
    },
  },
})
