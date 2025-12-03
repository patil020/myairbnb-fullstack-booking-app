const jwt = require('jsonwebtoken')
const config = require('../utils/config')
const AppError = require('../utils/AppError')

function authorization(req, res, next) {
  // public routes
  const publicRoutes = ['/user/register', '/user/login']

  // allow uploaded files publicly
  if (req.url.startsWith('/uploads')) return next()

  if (publicRoutes.includes(req.url)) return next()

  const authHeader = req.headers.authorization // "Bearer <token>"
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new AppError('Token is Missing', 401))
  }

  const token = authHeader.substring('Bearer '.length)

  try {
    const payload = jwt.verify(token, config.secret)
    req.userId = payload.userId
    return next()
  } catch (e) {
    return next(new AppError('Invalid Token', 401))
  }
}

module.exports = authorization
