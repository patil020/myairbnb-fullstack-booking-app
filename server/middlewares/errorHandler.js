const result = require('../utils/result')

function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500

  // server-side log (like Spring logs)
  console.error('ERROR:', err.message)

  return res.status(statusCode).send(result.createErrorResult(err.message))
}

module.exports = errorHandler
