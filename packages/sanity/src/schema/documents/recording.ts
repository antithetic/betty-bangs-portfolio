import {PlayIcon} from '@sanity/icons/Play'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {collaboratorsField} from '../common/collaboratorsField'
import {ARCHIVE_FIELD_GROUPS, RECORDING_TYPES} from '../common/definitions'
import {seoField} from '../common/seoField'

/** An audio or video recording; shown to editors as "Audio & Video". */
export const recording = defineType({
  name: 'recording',
  title: 'Audio & Video',
  type: 'document',
  icon: PlayIcon,
  groups: ARCHIVE_FIELD_GROUPS,
  description: 'A mix, live set or video that is hosted on another platform.',

  fields: [
    /** Recording name. */
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'details',
      description: 'The name visitors will see for this mix, set or video.',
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
    /** One or more kinds of recording. */
    defineField({
      name: 'recordingTypes',
      title: 'Type',
      type: 'array',
      group: 'details',
      description: 'Choose every type that applies. At least one is required.',
      of: [defineArrayMember({type: 'string'})],
      options: {list: [...RECORDING_TYPES]},
      validation: (Rule) => Rule.required().min(1).unique(),
    }),
    /** Link to the hosted audio or video. */
    defineField({
      name: 'url',
      title: 'Audio or Video Link',
      type: 'url',
      group: 'media',
      description:
        'Paste the full SoundCloud, Mixcloud, YouTube or Vimeo link, starting with https.',
      validation: (Rule) => Rule.required().uri({scheme: ['https']}),
    }),
    /** Date the recording was made. */
    defineField({
      name: 'recordedAt',
      title: 'Date Recorded',
      type: 'date',
      group: 'details',
      description: 'When it was recorded, not when it was uploaded.',
    }),
    /** Event where it was recorded. */
    defineField({
      name: 'event',
      title: 'Related Event',
      type: 'reference',
      group: 'details',
      description: 'Optional. Choose the event where this was recorded.',
      to: [{type: 'event'}],
    }),
    collaboratorsField({
      title: 'Collaborators',
      description: 'Add the people or groups featured, and their roles.',
      group: 'details',
    }),
    /** Notes about the recording. */
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      group: 'details',
      description:
        'Optional. Add context, such as the mood, setting or track list.',
    }),
    /** Artwork or still image. */
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      group: 'media',
      description: 'Artwork or a still shown in listings and link previews.',
      options: {hotspot: true},
    }),
    seoField(),
  ],

  preview: {
    select: {
      title: 'title',
      types: 'recordingTypes',
      date: 'recordedAt',
      media: 'coverImage',
    },
    prepare({title, types, date, media}) {
      const typeTitles = Object.values(types || {})
        .map(
          (type) =>
            RECORDING_TYPES.find((option) => option.value === type)?.title ||
            type,
        )
        .join(', ')
      return {
        title: title || 'Untitled recording',
        subtitle: [date?.slice(0, 4), typeTitles].filter(Boolean).join(' · '),
        media: media || PlayIcon,
      }
    },
  },
})
