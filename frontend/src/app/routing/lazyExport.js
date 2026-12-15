import { pickExport } from './pickExport.js'
import { DEFAULT_EXPORT_NAME } from './routing.constants.js'

export const lazyExport =
  (importModule, exportName = DEFAULT_EXPORT_NAME) =>
  async () =>
    pickExport(await importModule(), exportName)
