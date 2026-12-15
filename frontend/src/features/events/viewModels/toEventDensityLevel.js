import { YEAR_DAY_DENSITY_THRESHOLDS } from '../yearView.constants.js'

export const toEventDensityLevel = (count) =>
  YEAR_DAY_DENSITY_THRESHOLDS.filter((threshold) => count >= threshold).length
