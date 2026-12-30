import {CogIcon} from '@sanity/icons/Cog'
import {defineField, defineType} from 'sanity'

import {SITE_SETTINGS_FIELD_GROUPS} from '../common/definitions'

/**
 * Website-wide settings.
 *
 * A singleton document: only one should exist, with the ID `siteSettings`.
 */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  groups: SITE_SETTINGS_FIELD_GROUPS,

  fields: [
    /** Name of the website. */
    defineField({
      name: 'title',
      title: 'Site Title',
      type: 'string',
      group: 'general',
      description:
        'The website’s name, shown in browser tabs and search results.',
      validation: (Rule) => Rule.required().max(60),
    }),

    /** Default summary for search engines and link previews. */
    defineField({
      name: 'description',
      title: 'Site Description',
      type: 'text',
      rows: 3,
      group: 'sharing',
      description:
        'A short summary shown in search results. Aim for 160 characters or fewer.',
      validation: (Rule) =>
        Rule.max(160).warning('Search engines may cut off longer text.'),
    }),

    /** Default image for link previews. */
    defineField({
      name: 'shareImage',
      title: 'Sharing Image',
      type: 'image',
      group: 'sharing',
      options: {hotspot: true},
      description:
        'Shown when the site is shared on social media. Use 1200 × 630 pixels.',
    }),

    /** Optional text for the site footer. */
    defineField({
      name: 'footerText',
      title: 'Footer Text',
      type: 'string',
      group: 'general',
      description: 'Optional. A short line at the bottom of every page.',
    }),
  ],

  preview: {
    prepare() {
      return {title: 'Site Settings'}
    },
  },
})
