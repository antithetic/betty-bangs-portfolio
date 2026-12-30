import {affiliation} from './affiliation'
import {category} from './category'
import {collaborator} from './collaborator'
import {collection} from './collection'
import {profile} from './profile'
import {project} from './project'
import {siteSettings} from './siteSettings'
import {tag} from './tag'
import {venue} from './venue'

export const documentsSchema = [
  // documents
  affiliation,
  category,
  collaborator,
  collection,
  project,
  tag,
  venue,

  // Singletons
  profile,
  siteSettings,
]
