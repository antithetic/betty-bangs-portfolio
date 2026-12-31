import {affiliation} from './affiliation'
import {category} from './category'
import {collaborator} from './collaborator'
import {collection} from './collection'
import {homePage} from './homePage'
import {press} from './press'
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
  press,
  project,
  tag,
  venue,

  // Singletons
  homePage,
  profile,
  siteSettings,
]
