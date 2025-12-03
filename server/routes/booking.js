const express = require('express')
const pool = require('../db/db')
const result = require('../utils/result')
const AppError = require('../utils/AppError')

const router = express.Router()

router.post('/', (req, res, next) => {
  const { propertyId, total, fromDate, toDate } = req.body
  if (!propertyId || !total || !fromDate || !toDate) {
    return next(new AppError('Missing booking fields', 400))
  }

  const sql = `
    INSERT INTO bookings(userId, propertyId, fromDate, toDate, total)
    VALUES (?,?,?,?,?)
  `

  pool.query(sql, [req.userId, propertyId, fromDate, toDate, total], (error, data) => {
    if (error) return next(new AppError('DB error while creating booking', 500))
    res.send(result.createSuccessResult(data))
  })
})

router.get('/', (req, res, next) => {
  const sql = `
    SELECT 
      b.id, b.fromDate, b.toDate, b.total, b.createdTimestamp,
      p.title, p.profileImage
    FROM bookings b
    INNER JOIN property p ON b.propertyId = p.id
    WHERE b.userId = ?
    ORDER BY b.createdTimestamp DESC
  `

  pool.query(sql, [req.userId], (error, data) => {
    if (error) return next(new AppError('DB error while loading bookings', 500))
    res.send(result.createSuccessResult(data))
  })
})

module.exports = router
