import {defineField, defineType} from 'sanity'
import {FilterIcon} from '@sanity/icons/Filter'

export const category = defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  icon: FilterIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Category Name',
      type: 'string',
      description:
        'Enter a short, clear name that identifies a type of creative work, activity, or presentation. Use title case. Examples: Murals, Installations, Exhibitions, Fashion & Textiles, Music & DJ.',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description:
        'The unique URL-friendly identifier for this category. Generate it from the category name using the Generate button. Only change it manually when necessary.',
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
            `*[_type == "category" &&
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
        'Describe what this category represents and what kinds of content belong in it. Write 1–3 concise sentences. This description should help editors consistently decide when to assign this category to a Project, Artwork, Event, or Exhibition.',
    }),

    defineField({
      name: 'isActive',
      title: 'Active',
      type: 'boolean',
      initialValue: true,
      description:
        'Controls whether this category is available for use and displayed on the website. Disable a category when it should no longer be assigned to new content. Existing references will remain intact.',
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
