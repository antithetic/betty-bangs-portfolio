import {defineField, defineType} from 'sanity'

/**
 * Optional search and social sharing overrides for a single page.
 *
 * Empty fields fall back to the document's own content in the website query.
 */
export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  description:
    'Optional. Controls how this page appears in search results and when its link is shared. Leave these fields empty to use the page’s own content automatically.',

  fields: [
    /** Overrides the title in search results and link previews. */
    defineField({
      name: 'title',
      title: 'SEO Title',
      type: 'string',
      description: 'Optional. Leave empty to use the page’s title or name.',
      validation: (Rule) =>
        Rule.max(60).warning('Search engines may cut off longer titles.'),
    }),

    /** Overrides the summary in search results and link previews. */
    defineField({
      name: 'description',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      description:
        'Optional. Leave empty to use the page’s description or short bio.',
      validation: (Rule) =>
        Rule.max(160).warning('Search engines may cut off longer text.'),
    }),

    /** Overrides the image used in link previews. */
    defineField({
      name: 'image',
      title: 'Sharing Image',
      type: 'image',
      options: {hotspot: true},
      description:
        'Optional. Leave empty to use the page’s main image. Best at 1200 × 630 pixels.',
    }),

    /** Asks search engines not to list the page. */
    defineField({
      name: 'noIndex',
      title: 'Hide from Search Engines',
      type: 'boolean',
      initialValue: false,
      description:
        'Turn on to ask search engines not to list this page. It stays on the website.',
    }),
  ],
})
