const express = require('express')
const pool = require('../db/db')
const result = require('../utils/result')
const AppError = require('../utils/AppError')

const multer = require('multer')
const fs = require('fs')
const path = require('path')

const router = express.Router()
const upload = multer({ dest: 'uploads/' })

router.post('/', upload.single('photo'), (req, res, next) => {
  const {
    categoryId,
    title,
    details,
    address,
    contactNo,
    ownerName,
    isLakeView,
    isTV,
    isAC,
    isWifi,
    isMiniBar,
    isBreakfast,
    isParking,
    guests,
    bedrooms,
    beds,
    bathrooms,
    rent,
  } = req.body

  if (!title || !address || !ownerName || !contactNo) {
    return next(new AppError('Missing required property fields', 400))
  }
  if (!req.file) return next(new AppError('Property photo is required', 400))

  const ext = path.extname(req.file.originalname) || '.jpg'
  const newFileName = req.file.filename + ext

  fs.rename(req.file.path, path.join(req.file.destination, newFileName), (err) => {
    if (err) return next(new AppError('File rename failed', 500))

    const sql = `
      INSERT INTO property (
        categoryId, title, details, address, contactNo, ownerName, isLakeView,
        isTV, isAC, isWifi, isMiniBar, isBreakfast, isParking, guests,
        bedrooms, beds, bathrooms, rent, profileImage, userId
      ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    `

    pool.query(
      sql,
      [
        categoryId,
        title,
        details || '',
        address,
        contactNo,
        ownerName,
        isLakeView || 0,
        isTV || 0,
        isAC || 0,
        isWifi || 0,
        isMiniBar || 0,
        isBreakfast || 0,
        isParking || 0,
        guests || 0,
        bedrooms || 0,
        beds || 0,
        bathrooms || 0,
        rent || 0,
        newFileName,
        req.userId,
      ],
      (error, data) => {
        if (error) return next(new AppError('DB error while adding property', 500))
        res.send(result.createSuccessResult(data))
      }
    )
  })
})

router.get('/', (req, res, next) => {
  const searchTerm = req.query.searchTerm

  let sql = `
    SELECT id, title, address, rent, profileImage
    FROM property
  `
  const params = []

  if (searchTerm) {
    sql += ` WHERE title LIKE ?`
    params.push(`%${searchTerm}%`)
  }

  pool.query(sql, params, (error, data) => {
    if (error) return next(new AppError('DB error while loading properties', 500))
    res.send(result.createSuccessResult(data))
  })
})

router.get('/my', (req, res, next) => {
  const sql = `
    SELECT id, title, address, rent, profileImage
    FROM property
    WHERE userId = ?
  `
  pool.query(sql, [req.userId], (error, data) => {
    if (error) return next(new AppError('DB error while loading my properties', 500))
    res.send(result.createSuccessResult(data))
  })
})

router.get('/details/:id', (req, res, next) => {
  const { id } = req.params

  const sql = `
    SELECT  
      id, categoryId, title, details, address, contactNo, ownerName,
      isLakeView, isTV, isAC, isWifi, isMiniBar, isBreakfast, isParking,
      guests, bedrooms, beds, bathrooms, rent, profileImage, createdTimestamp  
    FROM property
    WHERE id = ?
  `

  pool.query(sql, [id], (error, data) => {
    if (error) return next(new AppError('DB error while loading property details', 500))
    if (!data || data.length === 0) return next(new AppError('Property does not exist', 404))

    res.send(result.createSuccessResult(data[0]))
  })
})

router.delete('/:id', (req, res, next) => {
  const { id } = req.params

  const sql = `DELETE FROM property WHERE id = ?`
  pool.query(sql, [id], (error, data) => {
    if (error) return next(new AppError('DB error while deleting property', 500))
    res.send(result.createSuccessResult(data))
  })
})

module.exports = router
