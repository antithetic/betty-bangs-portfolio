import {TagsIcon} from '@sanity/icons/Tags'
import {UserIcon} from '@sanity/icons/User'
import {UsersIcon} from '@sanity/icons/Users'
import type {StructureResolver} from 'sanity/structure'

/**
 * Studio sidebar structure, ordered by how often editors use each section.
 *
 * New document types must be added here to appear in the sidebar.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      // Singleton: opens the form directly
      S.listItem()
        .id('profile')
        .title('Artist Profile')
        .icon(UserIcon)
        .child(S.document().schemaType('profile').documentId('profile')),

      S.divider(),

      // The portfolio work
      S.documentTypeListItem('project').title('Projects'),
      S.documentTypeListItem('collection').title('Collections'),

      S.divider(),

      // Records that projects refer to
      S.listItem()
        .id('peopleAndPlaces')
        .title('People & Places')
        .icon(UsersIcon)
        .child(
          S.list()
            .title('People & Places')
            .items([
              S.documentTypeListItem('collaborator').title('Collaborators'),
              S.documentTypeListItem('affiliation').title('Affiliations'),
              S.documentTypeListItem('venue').title('Venues'),
            ]),
        ),

      S.listItem()
        .id('categoriesAndTags')
        .title('Categories & Tags')
        .icon(TagsIcon)
        .child(
          S.list()
            .title('Categories & Tags')
            .items([
              S.documentTypeListItem('category').title('Categories'),
              S.documentTypeListItem('tag').title('Tags'),
            ]),
        ),
    ])
