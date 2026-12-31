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

/**
 * Types of entities that can be associated with a project.
 */
export const AFFILIATION_ENTITY_TYPES = [
  {title: 'Organization', value: 'organization'},
  {title: 'Nonprofit', value: 'nonprofit'},
  {title: 'Business', value: 'business'},
  {title: 'Gallery', value: 'gallery'},
  {title: 'Venue', value: 'venue'},
  {title: 'Institution', value: 'institution'},
  {title: 'Community', value: 'community'},
  {title: 'Collective', value: 'collective'},
  {title: 'Individual', value: 'individual'},
  {title: 'Government', value: 'government'},
  {title: 'Other', value: 'other'},
] as const

/**
 * Ways an entity can participate in or support a project.
 */
export const AFFILIATION_INVOLVEMENT_OPTIONS = [
  {title: 'Sponsor', value: 'sponsor'},
  {title: 'Funder / Grant Provider', value: 'funder'},
  {title: 'Commissioner', value: 'commissioner'},
  {title: 'Host / Venue', value: 'host'},
  {title: 'Presenter', value: 'presenter'},
  {title: 'Organizer', value: 'organizer'},
  {title: 'Producer', value: 'producer'},
  {title: 'Community Partner', value: 'communityPartner'},
  {title: 'Resource Provider', value: 'resourceProvider'},
  {title: 'Exhibitor', value: 'exhibitor'},
  {title: 'Supporter', value: 'supporter'},
  {title: 'Other', value: 'other'},
] as const

/**
 * Field groups used to organize the Project document in Sanity Studio.
 *
 * Groups provide editors with a structured way to navigate
 * project information, collaboration details, media, and publishing settings.
 */
/**
 * Field groups used to organize the Project document in Sanity Studio.
 */
export const PROJECT_FIELD_GROUPS = [
  {name: 'details', title: 'Project Details', default: true},
  {name: 'editorial', title: 'Editorial'},
  {name: 'people', title: 'People & Partners'},
  {name: 'media', title: 'Media & Documentation'},
  {name: 'seo', title: 'SEO'},
  {name: 'publishing', title: 'Publishing'},
]

/**
 * Shared editorial status options used across document schemas.
 */
export const STATUS_OPTIONS = [
  {title: 'Draft', value: 'draft'},
  {title: 'In Progress', value: 'inProgress'},
  {title: 'Ready for Review', value: 'readyForReview'},
  {title: 'Complete', value: 'complete'},
  {title: 'Archived', value: 'archived'},
]

/**
 * Field groups used to organize the Venue document in Sanity Studio.
 */
export const VENUE_FIELD_GROUPS = [
  {name: 'details', title: 'Venue Details', default: true},
  {name: 'location', title: 'Location & Address'},
  {name: 'editorial', title: 'About the Venue'},
  {name: 'media', title: 'Media'},
  {name: 'seo', title: 'SEO'},
]

/**
 * Field groups used to organize the collection document in Sanity Studio.
 */
export const COLLECTION_TYPES = [
  {title: 'Medium / Discipline', value: 'medium'},
  {title: 'Context / Purpose', value: 'context'},
  {title: 'Era', value: 'era'},
  {title: 'Series / Theme', value: 'series'},
] as const

/**
 * Field groups used to organize the Collection document in Sanity Studio.
 */
export const COLLECTION_FIELD_GROUPS = [
  {name: 'details', title: 'Collection Details', default: true},
  {name: 'projects', title: 'Selected Content'},
  {name: 'media', title: 'Media'},
  {name: 'seo', title: 'SEO'},
  {name: 'publishing', title: 'Publishing'},
]

/**
 * Field groups used to organize the Artist Profile document in Sanity Studio.
 */
export const PROFILE_FIELD_GROUPS = [
  {name: 'basics', title: 'Basics', default: true},
  {name: 'about', title: 'About'},
  {name: 'contact', title: 'Contact'},
  {name: 'seo', title: 'SEO'},
]

/** Document types that may only have one document. */
export const SINGLETON_TYPES = ['homePage', 'profile', 'siteSettings']

/**
 * Field groups used to organize the Site Settings document in Sanity Studio.
 */
export const SITE_SETTINGS_FIELD_GROUPS = [
  {name: 'general', title: 'General', default: true},
  {name: 'sharing', title: 'Search & Sharing'},
]

/** Field groups for the Home Page document. */
export const HOME_PAGE_FIELD_GROUPS = [
  {name: 'hero', title: 'Hero', default: true},
  {name: 'featured', title: 'Featured Content'},
  {name: 'seo', title: 'SEO'},
]

/** Kinds of press coverage. */
export const PRESS_TYPES = [
  {title: 'Article', value: 'article'},
  {title: 'Interview', value: 'interview'},
  {title: 'Feature', value: 'feature'},
  {title: 'Review', value: 'review'},
  {title: 'Podcast / Video', value: 'media'},
  {title: 'Other', value: 'other'},
] as const

/** Kinds of events. */
export const EVENT_TYPES = [
  {title: 'DJ Set', value: 'djSet'},
  {title: 'Performance', value: 'performance'},
  {title: 'Rally / Action', value: 'rally'},
  {title: 'Benefit', value: 'benefit'},
  {title: 'Talk / Workshop', value: 'talk'},
  {title: 'Other', value: 'other'},
] as const

/** Kinds of recordings. */
export const RECORDING_TYPES = [
  {title: 'DJ Mix', value: 'djMix'},
  {title: 'Live Audio', value: 'liveAudio'},
  {title: 'Live Video', value: 'liveVideo'},
  {title: 'Other', value: 'other'},
] as const

/** Field groups shared by the Event and Recording documents. */
export const ARCHIVE_FIELD_GROUPS = [
  {name: 'details', title: 'Details', default: true},
  {name: 'media', title: 'Media'},
  {name: 'seo', title: 'SEO'},
]

/** Artistic mediums, used for filtering artworks. */
export const ARTWORK_MEDIUMS = [
  {title: 'Painting', value: 'painting'},
  {title: 'Drawing', value: 'drawing'},
  {title: 'Digital', value: 'digital'},
  {title: 'Installation', value: 'installation'},
  {title: 'Sculpture', value: 'sculpture'},
  {title: 'Photography', value: 'photography'},
  {title: 'Mixed Media', value: 'mixedMedia'},
  {title: 'Other', value: 'other'},
] as const

/** Whether an artwork can be acquired. */
export const AVAILABILITY_OPTIONS = [
  {title: 'Available', value: 'available'},
  {title: 'Sold', value: 'sold'},
  {title: 'Not for Sale', value: 'notForSale'},
  {title: 'Private Collection', value: 'privateCollection'},
] as const

/** Field groups for the Artwork document. */
export const ARTWORK_FIELD_GROUPS = [
  {name: 'basics', title: 'Basics', default: true},
  {name: 'media', title: 'Media'},
  {name: 'about', title: 'About'},
  {name: 'specs', title: 'Size & Availability'},
  {name: 'connections', title: 'Connections'},
  {name: 'seo', title: 'SEO'},
]
