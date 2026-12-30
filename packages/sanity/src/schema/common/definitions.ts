/**
 * Shared definitions used across Sanity schemas.
 *
 * Keep reusable option lists and other common definitions
 * here to maintain consistency across document types.
 */

/**
 * Available creative, organizational, and professional roles.
 *
 * Shared by the Betty's Role field and collaborator role fields.
 */
export const ROLE_OPTIONS = [
  {title: 'Artist', value: 'artist'},
  {title: 'Lead Artist', value: 'leadArtist'},
  {title: 'Co-Artist', value: 'coArtist'},
  {title: 'Organizer', value: 'organizer'},
  {title: 'Curator', value: 'curator'},
  {title: 'Creative Director', value: 'creativeDirector'},
  {title: 'Art Director', value: 'artDirector'},
  {title: 'DJ / Music Curator', value: 'musicCurator'},
  {title: 'Facilitator', value: 'facilitator'},
  {title: 'Producer', value: 'producer'},
  {title: 'Designer', value: 'designer'},
  {title: 'Educator', value: 'educator'},
  {title: 'Founder', value: 'founder'},
  {title: 'Contributor', value: 'contributor'},
  {title: 'Speaker', value: 'speaker'},
] as const

/**
 * Type representing an available role value.
 */
export type RoleValue = (typeof ROLE_OPTIONS)[number]['value']
