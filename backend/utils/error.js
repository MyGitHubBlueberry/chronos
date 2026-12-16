class AppError extends Error {
  isOperational = true;

  constructor(message, status, code) {
    super(message);
    this.status = status;
    if (code) this.code = code;
  }
}

class BadRequestError extends AppError {
  constructor(message = 'Bad Request', code) {
    super(message, 400, code);
  }
}

class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super(message, 401);
  }
}

class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super(message, 403);
  }
}

class NotFoundError extends AppError {
  constructor(message = 'Not Found', code) {
    super(message, 404, code);
  }
}

class ConflictError extends AppError {
  constructor(message = 'Conflict') {
    super(message, 409);
  }
}

class ImATeapotError extends AppError {
  constructor(message = "I'm a tea pot") {
    super(message, 418);
  }
}

class NotImplementedError extends AppError {
  constructor(message = 'Not Implemented') {
    super(message, 501);
  }
}

class ServerError extends AppError {
  constructor(message = 'Internal Server Error') {
    super(message, 500);
    this.isOperational = false;
  }
}

class ValidationError extends BadRequestError {
  constructor(message = 'Validation Failed', details = []) {
    super(message);
    this.details = details;
  }
}

export {
  AppError,
  BadRequestError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  ConflictError,
  ImATeapotError,
  NotImplementedError,
  ValidationError,
  ServerError
};
