import React, { useState } from 'react'
import { toast } from 'react-toastify'

function ContactUs() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const onSubmit = (e) => {
    e.preventDefault()

    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.warn('Please fill all fields')
      return
    }

    // For now: just show success (you can connect backend email route later)
    toast.success('Thanks! We received your message.')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className='container mt-4'>
      <h2 className='page-header mb-3'>Contact Us</h2>

      <div className='row g-3'>
        <div className='col-md-7'>
          <form onSubmit={onSubmit} className='p-4 border rounded bg-light'>
            <div className='mb-3'>
              <label className='form-label'>Name</label>
              <input
                className='form-control'
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder='Your name'
              />
            </div>

            <div className='mb-3'>
              <label className='form-label'>Email</label>
              <input
                type='email'
                className='form-control'
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder='your@email.com'
              />
            </div>

            <div className='mb-3'>
              <label className='form-label'>Subject</label>
              <input
                className='form-control'
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder='Topic'
              />
            </div>

            <div className='mb-3'>
              <label className='form-label'>Message</label>
              <textarea
                className='form-control'
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder='Write your message...'
              />
            </div>

            <button className='btn btn-primary'>Send (Demo)</button>
<p className='text-muted mt-2 mb-0' style={{ fontSize: 14 }}>
  Note: This form is UI-only right now. Backend/DB integration will be added later.
</p>

          </form>
        </div>

        <div className='col-md-5'>
          <div className='p-4 border rounded bg-white h-100'>
            <h5>Support</h5>
            <p className='text-muted mb-1'>Email: support@myairbnb.com</p>
            <p className='text-muted mb-1'>Phone: +91 90000 00000</p>
            <p className='text-muted mb-3'>Working Hours: 10:00 AM – 6:00 PM</p>

            <h6 className='mt-3'>Location</h6>
            <p className='text-muted mb-0'>
              Pune, Maharashtra, India
            </p>

            <hr />

            <p className='text-muted mb-0'>
              Tip: You can later connect this form to your backend `/review/send-email`
              route (NodeMailer) to actually send emails.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUs
