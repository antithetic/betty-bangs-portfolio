import {defineType, defineField} from 'sanity'
import {ROLE_OPTIONS} from '../common/definitions'
import {ProjectCollaboratorPreview} from '../components/ProjectCollaboratorPreview'

export const projectCollaborator = defineType({
  name: 'projectCollaborator',
  title: 'Project Collaborator',
  type: 'object',

  components: {
    preview: ProjectCollaboratorPreview,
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
      name: 'role',
      title: 'Role',
      type: 'string',
      description: 'Select this collaborator’s role in this project.',
      options: {
        list: [...ROLE_OPTIONS],
        layout: 'dropdown',
      },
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
      subtitle: 'role',
      description: 'contribution',
    },
  },
})
