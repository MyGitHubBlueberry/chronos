import { LAZY_EXPORT_MISSING_MESSAGE } from './routing.constants.js'

export const pickExport = (module, exportName) => {
  if (!(exportName in module)) throw new Error(`${LAZY_EXPORT_MISSING_MESSAGE} "${exportName}"`)

  return module[exportName]
}
