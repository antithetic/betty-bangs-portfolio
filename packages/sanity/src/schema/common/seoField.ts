import {defineField} from 'sanity'

/**
 * Creates the shared SEO field, so every document
 * gives editors the same guidance.
 */
export const seoField = () =>
  defineField({
    name: 'seo',
    title: 'SEO',
    type: 'seo',
    group: 'seo',
    description:
      'Optional. Controls how this page appears in search results and when its link is shared. Leave these fields empty to use the page’s own content automatically.',
  })
