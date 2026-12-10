import { NETWORK_ERROR } from './api.constants.js'
import { ApiError } from './ApiError.js'

export class NetworkError extends ApiError {
  constructor() {
    super(null, NETWORK_ERROR)
    this.name = 'NetworkError'
  }
}
