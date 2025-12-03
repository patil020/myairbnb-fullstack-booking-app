const express = require('express')
const multer = require('multer')
const fs = require('fs')
const path = require('path')

const pool = require('../db/db')
const result = require('../utils/result')
const AppError = require('../utils/AppError')

const router = express.Router()

const upload = multer({ dest: 'uploads/' })

router.post('/', upload.single('icon'), (req, res, next) => {
  const { title, details } = req.body
  if (!title) return next(new AppError('Category title is required', 400))
  if (!req.file) return next(new AppError('Category icon is required', 400))

  const ext = path.extname(req.file.originalname) || '.jpg'
  const newFileName = req.file.filename + ext

  fs.rename(req.file.path, path.join(req.file.destination, newFileName), (err) => {
    if (err) return next(new AppError('File rename failed', 500))

    const sql = `INSERT INTO category(title, details, image) VALUES(?,?,?)`
    pool.query(sql, [title, details || '', newFileName], (error, data) => {
      if (error) return next(new AppError('DB error while adding category', 500))
      res.send(result.createSuccessResult(data))
    })
  })
})

router.get('/', (req, res, next) => {
  const sql = `SELECT id, title, image FROM category`
  pool.query(sql, (error, data) => {
    if (error) return next(new AppError('DB error while loading categories', 500))
    res.send(result.createSuccessResult(data))
  })
})

module.exports = router
