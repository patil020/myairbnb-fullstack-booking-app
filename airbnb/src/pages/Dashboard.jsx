import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()
  const firstName = sessionStorage.getItem('firstName') || 'Guest'

  const onLogout = () => {
    sessionStorage.removeItem('firstName')
    sessionStorage.removeItem('lastName')
    sessionStorage.removeItem('token')
    navigate('/')
  }

  return (
    <div className='mt-4'>
      <div className='p-4 rounded shadow-sm bg-light'>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h2 className='mb-2'>Welcome, {firstName} 👋</h2>
            <p className='text-muted mb-0'>
              Browse properties, save favorites, and book your stay.
            </p>
          </div>

          <button onClick={onLogout} className="btn btn-outline-danger">
            Logout
          </button>
        </div>

        <div className='row g-3 mt-3'>
          <div className='col-md-4'>
            <div className='p-3 border rounded bg-white h-100'>
              <h5>Properties</h5>
              <p className='text-muted'>Explore and search stays.</p>
              <Link className='btn btn-primary btn-sm' to='/home/properties'>
                Explore
              </Link>
            </div>
          </div>

          <div className='col-md-4'>
            <div className='p-3 border rounded bg-white h-100'>
              <h5>Wishlist</h5>
              <p className='text-muted'>Your saved properties.</p>
              <Link className='btn btn-danger btn-sm' to='/home/wishlist'>
                Open
              </Link>
            </div>
          </div>

          <div className='col-md-4'>
            <div className='p-3 border rounded bg-white h-100'>
              <h5>Bookings</h5>
              <p className='text-muted'>View your reservations.</p>
              <Link className='btn btn-success btn-sm' to='/home/bookings'>
                View
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
