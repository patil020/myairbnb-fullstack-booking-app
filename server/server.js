const express = require('express')
const cors = require('cors')

const authorization = require('./routes/authorization')
const bookingRouter = require('./routes/booking')
const categoryRouter = require('./routes/category')
const propertyRouter = require('./routes/property')
const reviewRouter = require('./routes/review')
const userRouter = require('./routes/user')

const errorHandler = require('./middlewares/errorHandler')

const app = express()

app.use(cors())
app.use(express.json())

// ✅ expose uploads publicly
app.use('/uploads', express.static('uploads'))

// ✅ JWT middleware
app.use(authorization)

// routes
app.use('/booking', bookingRouter)
app.use('/category', categoryRouter)
app.use('/property', propertyRouter)
app.use('/review', reviewRouter)
app.use('/user', userRouter)

// ✅ global error handler (MUST be last)
app.use(errorHandler)

app.listen(4000, 'localhost', () => {
  console.log('server started at port 4000')
})
