import {defineArrayMember, defineField} from 'sanity'

interface ContentFieldOptions {
  /**
   * Name used to store the field in Sanity.
   */
  name?: string

  /**
   * Label displayed to editors in Sanity Studio.
   */
  title?: string

  /**
   * Description displayed below the field in Sanity Studio.
   */
  description?: string

  group?: string
}

/**
 * Creates a reusable Portable Text field for rich-text content.
 *
 * Can be used for project descriptions, biographies, articles,
 * stories, and other long-form content across document types.
 *
 * @param options - Optional field configuration.
 * @returns A reusable Sanity Portable Text field.
 */
export const contentField = ({
  name = 'content',
  title = 'Content',
  description = 'Write and format your content here.',
  group,
}: ContentFieldOptions = {}) =>
  defineField({
    name,
    title,
    type: 'array',
    description,
    group,
    of: [
      defineArrayMember({
        type: 'block',
        styles: [
          {title: 'Normal', value: 'normal'},
          {title: 'Heading 2', value: 'h2'},
          {title: 'Heading 3', value: 'h3'},
          {title: 'Quote', value: 'blockquote'},
        ],
        marks: {
          decorators: [
            {title: 'Bold', value: 'strong'},
            {title: 'Italic', value: 'em'},
          ],
          annotations: [
            defineArrayMember({
              name: 'link',
              type: 'object',
              title: 'Link',
              fields: [
                defineField({
                  name: 'href',
                  type: 'url',
                  title: 'URL',
                  validation: (Rule) =>
                    Rule.uri({
                      scheme: ['http', 'https', 'mailto'],
                    }),
                }),
              ],
            }),
          ],
        },
      }),
    ],
  })
