import {CalendarIcon} from '@sanity/icons/Calendar'
import {CogIcon} from '@sanity/icons/Cog'
import {HomeIcon} from '@sanity/icons/Home'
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
      S.listItem()
        .id('homePage')
        .title('Home Page')
        .icon(HomeIcon)
        .child(S.document().schemaType('homePage').documentId('homePage')),
      S.listItem()
        .id('profile')
        .title('Artist Profile')
        .icon(UserIcon)
        .child(S.document().schemaType('profile').documentId('profile')),

      S.divider(),

      S.documentTypeListItem('project').title('Projects'),
      S.documentTypeListItem('artwork').title('Artworks'),
      S.documentTypeListItem('collection').title('Collections'),

      S.listItem()
        .id('musicAndEvents')
        .title('Music & Events')
        .icon(CalendarIcon)
        .child(
          S.list()
            .title('Music & Events')
            .items([
              S.documentTypeListItem('event').title('Events'),
              S.documentTypeListItem('recording').title('Audio & Video'),
            ]),
        ),

      S.documentTypeListItem('press').title('Press'),

      S.divider(),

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

      S.divider(),

      S.listItem()
        .id('siteSettings')
        .title('Site Settings')
        .icon(CogIcon)
        .child(
          S.document().schemaType('siteSettings').documentId('siteSettings'),
        ),
    ])
