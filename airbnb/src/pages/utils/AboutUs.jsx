import React from 'react'

function AboutUs() {
  return (
    <div className='container mt-4'>
      <h2 className='page-header mb-3'>About Us</h2>

      <div className='p-4 border rounded bg-light'>
        <h4 className='mb-2'>MyAirbnb</h4>
        <p className='text-muted'>
          MyAirbnb is a mini Airbnb-style platform where users can explore properties,
          view amenities, add listings, save favorites to wishlist, and reserve stays.
        </p>

        <h5 className='mt-4'>What you can do</h5>
        <ul className='mt-2'>
          <li>Login/Register with secure authentication</li>
          <li>Browse and search properties</li>
          <li>View complete property details + amenities</li>
          <li>Add properties with image upload</li>
          <li>Wishlist your favorite stays</li>
          <li>Reserve property and view bookings</li>
          <li>Update user profile</li>
        </ul>

        <h5 className='mt-4'>Tech Stack (MERN style)</h5>
        <ul className='mt-2'>
          <li><b>Frontend:</b> React + Vite + Bootstrap + Redux Toolkit</li>
          <li><b>Backend:</b> Node.js + Express</li>
          <li><b>Database:</b> MySQL</li>
          <li><b>Auth:</b> JWT</li>
          <li><b>Upload:</b> Multer + static serving</li>
        </ul>

        <p className='mt-3 text-muted mb-0'>
          Built as a practice project to learn full-stack development, API integration,
          authentication, and clean project structure.
        </p>
      </div>
    </div>
  )
}

export default AboutUs
