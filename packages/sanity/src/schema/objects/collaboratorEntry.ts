import {defineType, defineField, defineArrayMember} from 'sanity'
import {UserIcon} from '@sanity/icons/User'
import {ROLE_OPTIONS} from '../common/definitions'
import {CollaboratorEntryPreview} from '../components/CollaboratorEntryPreview'

export const collaboratorEntry = defineType({
  name: 'contentCollaborator',
  title: 'Content Collaborator',
  type: 'object',

  components: {
    preview: CollaboratorEntryPreview,
  },

  fields: [
    defineField({
      name: 'collaborator',
      title: 'Collaborator',
      type: 'reference',
      to: [{type: 'collaborator'}],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'roles',
      title: 'Roles',
      type: 'array',
      description: 'Select this collaborator’s roles in this project.',
      of: [
        defineArrayMember({
          type: 'string',
          options: {
            list: [...ROLE_OPTIONS],
          },
        }),
      ],
      validation: (Rule) => Rule.unique(),
    }),

    defineField({
      name: 'contribution',
      title: 'Contribution',
      type: 'text',
      rows: 3,
      description: 'Describe this collaborator’s contribution to this project.',
    }),
  ],

  preview: {
    select: {
      title: 'collaborator.name',
      media: 'collaborator.image',
      roles: 'roles',
      contribution: 'contribution',
    },

    // prepare({title, media, roles, contribution}) {
    //   return {
    //     title: title || 'Unnamed collaborator',
    //     subtitle: Array.isArray(roles) ? roles.join(', ') : undefined,
    //     media: media || UserIcon,
    //     description: contribution,
    //   }
    // },
    prepare({title, media, roles, contribution}) {
      const roleTitles = (Array.isArray(roles) ? roles : [])
        .map(
          (role: string) =>
            ROLE_OPTIONS.find((option) => option.value === role)?.title || role,
        )
        .filter(Boolean)

      return {
        title: title || 'Unnamed collaborator',
        subtitle: roleTitles.join(', ') || undefined,
        media: media || UserIcon,
        description: contribution,
      }
    },
  },
})
