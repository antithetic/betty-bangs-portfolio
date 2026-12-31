import {affiliation} from './affiliation'
import {artwork} from './artwork'
import {category} from './category'
import {collaborator} from './collaborator'
import {collection} from './collection'
import {event} from './event'
import {homePage} from './homePage'
import {press} from './press'
import {profile} from './profile'
import {project} from './project'
import {recording} from './recording'
import {siteSettings} from './siteSettings'
import {tag} from './tag'
import {venue} from './venue'

export const documentsSchema = [
  // documents
  affiliation,
  artwork,
  category,
  collaborator,
  collection,
  event,
  press,
  project,
  recording,
  tag,
  venue,

  // Singletons
  homePage,
  profile,
  siteSettings,
]
