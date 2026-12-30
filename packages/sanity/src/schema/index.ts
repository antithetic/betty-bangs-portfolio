import {documentsSchema} from './documents'
import {objectsSchema} from './objects'

export const schemaTypes = [...documentsSchema, ...objectsSchema]
