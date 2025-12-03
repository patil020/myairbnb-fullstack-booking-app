const express = require('express')
const router = express.Router()
const nodeMailer = require('nodemailer')

router.post('/send-email', async (request, response) => {
  const { emailAddress, subject, body } = request.body

  const transport = nodeMailer.createTransport({
    service: 'gmail',
    auth: {
      user: '',
      pass: '',
    },
  })

  await transport.sendMail({
    from: '',
    to: emailAddress,
    subject,
    html: body,
  })

  response.send('ok')
})

module.exports = router
