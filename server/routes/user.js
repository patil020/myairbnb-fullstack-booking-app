const express = require('express')
const cryptoJs = require('crypto-js')
const jwt = require('jsonwebtoken')

const pool = require('../db/db')
const result = require('../utils/result')
const config = require('../utils/config')
const AppError = require('../utils/AppError')

const router = express.Router()

router.post('/register', (req, res, next) => {
  const { firstName, lastName, email, password, phone } = req.body

  if (!firstName || !lastName || !email || !password || !phone) {
    return next(new AppError('Missing required fields', 400))
  }

  const encryptedPassword = String(cryptoJs.SHA256(password))

  const sql = `
    INSERT INTO user(firstName, lastName, email, password, phoneNumber)
    VALUES(?,?,?,?,?)
  `

  pool.query(
    sql,
    [firstName, lastName, email, encryptedPassword, phone],
    (error, data) => {
      if (error) {
        // common MySQL duplicate email
        if (error.code === 'ER_DUP_ENTRY') {
          return next(new AppError('Email already exists', 409))
        }
        return next(new AppError('DB error while registering user', 500))
      }
      res.send(result.createSuccessResult(data))
    }
  )
})

router.post('/login', (req, res, next) => {
  const { email, password } = req.body
  if (!email || !password) return next(new AppError('Email and password required', 400))

  const encryptedPassword = String(cryptoJs.SHA256(password))
  const sql = `SELECT * FROM user WHERE email = ? AND password = ?`

  pool.query(sql, [email, encryptedPassword], (error, data) => {
    if (error) return next(new AppError('DB error while login', 500))

    if (!data || data.length === 0) {
      return next(new AppError('Invalid email or password', 401))
    }

    const user = data[0]
    const payload = { userId: user.id }
    const token = jwt.sign(payload, config.secret)

    const body = {
      token,
      firstName: user.firstName,
      lastName: user.lastName,
    }

    res.send(result.createSuccessResult(body))
  })
})

router.get('/profile', (req, res, next) => {
  const sql = `
    SELECT firstName, lastName, phoneNumber, email
    FROM user
    WHERE id = ?
  `

  pool.query(sql, [req.userId], (error, users) => {
    if (error) return next(new AppError('DB error while loading profile', 500))
    if (!users || users.length === 0) return next(new AppError('User does not exist', 404))

    res.send(result.createSuccessResult(users[0]))
  })
})

router.put('/profile', (req, res, next) => {
  const { firstName, lastName, phone } = req.body
  if (!firstName || !lastName || !phone) return next(new AppError('Missing required fields', 400))

  const sql = `UPDATE user SET firstName=?, lastName=?, phoneNumber=? WHERE id = ?`

  pool.query(sql, [firstName, lastName, phone, req.userId], (error, data) => {
    if (error) return next(new AppError('DB error while updating profile', 500))
    res.send(result.createSuccessResult(data))
  })
})

module.exports = router
