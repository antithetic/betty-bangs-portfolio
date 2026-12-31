import {CalendarIcon} from '@sanity/icons/Calendar'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {collaboratorsField} from '../common/collaboratorsField'
import {ARCHIVE_FIELD_GROUPS, EVENT_TYPES} from '../common/definitions'
import {seoField} from '../common/seoField'

/** A past or upcoming event. */
export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  icon: CalendarIcon,
  groups: ARCHIVE_FIELD_GROUPS,
  description:
    'A show, set, action or talk, whether it is coming up or already happened.',

  fields: [
    /** Event name. */
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'details',
      description: 'The event name as visitors should see it.',
      validation: (Rule) => Rule.required(),
    }),
    /** Web address ending. */
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'details',
      description:
        'The web address ending. Click "Generate" after entering a title. Avoid changing it after publishing.',
      options: {source: 'title', maxLength: 96},
      validation: (Rule) => Rule.required(),
    }),
    /** One or more kinds of event. */
    defineField({
      name: 'eventTypes',
      title: 'Event Types',
      type: 'array',
      group: 'details',
      description: 'Choose every type that applies. At least one is required.',
      of: [defineArrayMember({type: 'string'})],
      options: {list: [...EVENT_TYPES]},
      validation: (Rule) => Rule.required().min(1).unique(),
    }),
    /** Start date and time. */
    defineField({
      name: 'startsAt',
      title: 'Date and Time',
      type: 'datetime',
      group: 'details',
      description:
        'When the event starts. This decides whether it counts as upcoming or past.',
      validation: (Rule) => Rule.required(),
    }),
    /** Where it takes place. */
    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'reference',
      group: 'details',
      description:
        'Search for the venue. If it isn’t listed, create it. Leave empty if none.',
      to: [{type: 'venue'}],
    }),
    collaboratorsField({
      title: 'Collaborators',
      description: 'Add the people or groups who took part, and their roles.',
      group: 'details',
    }),
    /** Summary of the event. */
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      group: 'details',
      description:
        'A few sentences about what the event is or was, and why it matters.',
    }),
    /** Tickets or RSVP page; hidden once the event has started. */
    defineField({
      name: 'ticketUrl',
      title: 'Ticket or RSVP Link',
      type: 'url',
      group: 'details',
      description:
        'Optional. Where visitors can buy tickets or RSVP. This field hides once the event starts.',
      hidden: ({document}) => {
        const startsAt = document?.startsAt
        return typeof startsAt === 'string' && new Date(startsAt) < new Date()
      },
    }),
    /** Larger project this event belongs to. */
    defineField({
      name: 'project',
      title: 'Related Project',
      type: 'reference',
      group: 'details',
      description:
        'Optional. Choose a project if this event is part of a larger body of work.',
      to: [{type: 'project'}],
    }),
    /** Main image. */
    defineField({
      name: 'image',
      title: 'Flyer or Cover Image',
      type: 'image',
      group: 'media',
      description:
        'The main image for this event. Crop it to keep the important part in view.',
      options: {hotspot: true},
    }),
    /** Photos from the event. */
    defineField({
      name: 'photos',
      title: 'Photos',
      type: 'array',
      group: 'media',
      description:
        'Optional. Upload photos from the event and drag to reorder them.',
      of: [defineArrayMember({type: 'image', options: {hotspot: true}})],
    }),
    seoField(),
  ],

  preview: {
    select: {
      title: 'title',
      startsAt: 'startsAt',
      venue: 'venue.name',
      media: 'image',
    },
    prepare({title, startsAt, venue, media}) {
      const date = startsAt
        ? new Date(startsAt).toLocaleDateString('en-US', {dateStyle: 'medium'})
        : undefined
      return {
        title: title || 'Untitled event',
        subtitle: [date, venue].filter(Boolean).join(' · '),
        media: media || CalendarIcon,
      }
    },
  },
})
