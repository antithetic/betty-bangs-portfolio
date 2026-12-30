import {TagIcon} from '@sanity/icons/Tag'
import {defineField, defineType} from 'sanity'

export const tag = defineType({
  name: 'tag',
  title: 'Tag',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Tag Name',
      type: 'string',
      description:
        'Enter a concise keyword or phrase describing a subject, theme, topic, identity, or concept associated with the content. Use consistent naming and capitalization. Examples: Chicana Identity, LGBTQ+, Body Positivity, Cultural Preservation, Social Justice.',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description:
        'The unique URL-friendly identifier for this tag. Generate it from the tag name using the Generate button. Only change it manually when necessary.',
      options: {
        source: 'title',
        maxLength: 96,
        isUnique: async (value, context) => {
          const client = context.getClient({
            apiVersion: '2025-01-01',
          })

          const id = context.document?._id?.replace(/^drafts\./, '')

          const params = {
            slug: value,
            draftId: id ? `drafts.${id}` : '',
            publishedId: id ?? '',
          }

          return !(await client.fetch(
            `*[_type == "tag" &&
              slug.current == $slug &&
              !(_id in [$draftId, $publishedId])
            ][0]._id`,
            params,
          ))
        },
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description:
        'Explain what this tag represents and when editors should apply it to content. Write 1–2 concise sentences. Use this field to clarify the meaning of the tag and help maintain consistent tagging across Projects, Artwork, Events, and Exhibitions.',
    }),

    defineField({
      name: 'isActive',
      title: 'Active',
      type: 'boolean',
      initialValue: true,
      description:
        'Controls whether this tag is available for assignment and displayed on the website. Disable a tag when it should no longer be used for new content. Existing references will remain intact.',
    }),
  ],

  preview: {
    select: {
      title: 'title',
      isActive: 'isActive',
    },
    prepare({title, isActive}) {
      return {
        title,
        subtitle: isActive ? 'Active' : 'Inactive',
      }
    },
  },
})
