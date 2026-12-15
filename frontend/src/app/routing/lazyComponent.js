import PageChunkLoadError from '../layout/PageChunkLoadError.jsx'
import { pickExport } from './pickExport.js'
import { DEFAULT_EXPORT_NAME } from './routing.constants.js'

export const lazyComponent =
  (importModule, { exportName = DEFAULT_EXPORT_NAME, Fallback = PageChunkLoadError } = {}) =>
  async () => {
    const module = await importModule().catch(() => null)

    return module ? pickExport(module, exportName) : Fallback
  }
