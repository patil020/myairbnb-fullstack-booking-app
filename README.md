````markdown
# MyAirbnb – Full-Stack Booking App (Node + React + MySQL)

A mini **Airbnb-style booking application** built as a full-stack project using:

- **Backend:** Node.js, Express, MySQL, JWT, Multer  
- **Frontend:** React (Vite), React Router, Redux Toolkit, Axios, Bootstrap

Users can register, log in, browse properties, add their own properties, add properties to a wishlist, and book stays.

---

##  Overview

**MyAirbnb** is a simplified Airbnb clone where a user can:

- Create an account and log in
- See all available properties
- Search properties by title
- View property details & amenities
- Reserve a property for selected dates
- Add their own properties (host side)
- Manage **My Properties**
- Maintain a **Wishlist**
- View **My Bookings**
- Update profile details

The project is structured as a typical **full-stack app** with a separate `server` (backend) and `client` (frontend).

---

##  Features

###  User & Auth

- Register with first name, last name, email, phone, password
- Login using email & password
- JWT-based stateless authentication
- Protected APIs using custom Express middleware

###  Properties

- Add property as a host:
  - Title, details, address, contact details
  - Rent, guests, bedrooms, beds, bathrooms
  - Amenities (AC, WiFi, TV, Parking, Breakfast, Minibar, Lake View)
  - Property image upload
- View all properties
- Search properties by title
- View **My Properties** (user-specific)
- Delete own properties

###  Wishlist (Redux Toolkit)

- Add a property to wishlist from the property card (heart icon)
- Show wishlist count in Navbar → `Wishlist(count)`
- Wishlist page lists all saved properties
- Remove a property from wishlist

###  Bookings

- Select check-in and check-out dates
- Reserve a property → booking stored in DB
- View **My Bookings** with:
  - Property title & image
  - Booking date, check-in date, check-out date

###  Profile

- View profile (first name, last name, email, phone)
- Update name and phone number
- Email is read-only

### 📄 Static Pages

- About Us page
- Contact Us page (UI only, no backend storage yet)

---

##  Tech Stack

### Frontend

- React (Vite)
- React Router
- Redux Toolkit (`@reduxjs/toolkit`)
- React-Redux
- Axios (custom instance + interceptors)
- React Bootstrap Icons
- React Toastify (notifications)
- Bootstrap / custom CSS

### Backend

- Node.js
- Express.js
- MySQL2 (DB connection pool)
- JWT (`jsonwebtoken`)
- Password hashing: `crypto-js` (SHA256)
- Multer (file uploads)
- CORS
- Nodemailer (prepared for future email feature)
- Custom response helper (`result.js`)

### Database

- **MySQL**
- Tables:
  - `user`
  - `category`
  - `property`
  - `bookings`

---

##  Project Structure

```bash
myairbnb-node-react/
  ├── server/               # Node + Express backend
  │   ├── db/
  │   │   └── db.js         # MySQL connection
  │   ├── routes/
  │   │   ├── authorization.js
  │   │   ├── user.js
  │   │   ├── category.js
  │   │   ├── property.js
  │   │   └── booking.js
  │   ├── utils/
  │   │   ├── config.js     # JWT secret
  │   │   └── result.js     # standard JSON response wrapper
  │   ├── uploads/          # uploaded images (runtime)
  │   └── server.js         # app entry
  │
  └── client/               # React frontend
      ├── src/
      │   ├── components/
      │   │   ├── Navbar.jsx
      │   │   ├── Property.jsx
      │   │   ├── Booking.jsx
      │   │   └── WishlistItem.jsx
      │   ├── pages/
      │   │   ├── auth/
      │   │   │   ├── Login.jsx
      │   │   │   └── Register.jsx
      │   │   ├── property/
      │   │   │   ├── Properties.jsx
      │   │   │   ├── MyProperties.jsx
      │   │   │   └── AddProperty.jsx
      │   │   ├── bookings/
      │   │   │   └── Bookings.jsx
      │   │   ├── user/
      │   │   │   └── Profile.jsx
      │   │   ├── wishlist/
      │   │   │   └── Wishlist.jsx
      │   │   └── utils/
      │   │       ├── AboutUs.jsx
      │   │       └── ContactUs.jsx
      │   ├── features/
      │   │   └── wishlist.slice.js
      │   ├── contexts/
      │   │   └── auth.context.js
      │   ├── services/
      │   │   ├── api.js
      │   │   ├── user.js
      │   │   ├── property.js
      │   │   ├── category.js
      │   │   └── bookings.js
      │   ├── store.js
      │   ├── App.jsx
      │   └── config.js
      └── main.jsx / index.html
````

---

##  Backend – Key Parts

###  Database Pool

```js
// server/db/db.js
const mysql = require('mysql2')

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'airbnb_db',
})

module.exports = pool
```

###  JWT Config

```js
// server/utils/config.js
module.exports = {
  secret: 'uaibfjkendu2982y347832y4bebjsjasb',
}
```

###  Response Helper

```js
// server/utils/result.js
function createResult(error, data) {
  if (data) return createSuccessResult(data)
  else return createErrorResult(error)
}

function createSuccessResult(data) {
  return { status: 'success', data }
}

function createErrorResult(error) {
  return { status: 'error', error }
}

module.exports = { createResult, createSuccessResult, createErrorResult }
```

### 🛡 Authorization Middleware (JWT)

```js
// server/routes/authorization.js
const jwt = require('jsonwebtoken')
const result = require('../utils/result')
const config = require('../utils/config')

function authorization(req, res, next) {
  const publicRoutes = ['/user/register', '/user/login']

  if (publicRoutes.includes(req.url)) {
    return next()
  }

  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.send(result.createErrorResult('Token is missing'))
  }

  const token = authHeader.substring('Bearer '.length)

  try {
    const payload = jwt.verify(token, config.secret)
    req.userId = payload.userId
    next()
  } catch (e) {
    return res.send(result.createErrorResult('Invalid or expired token'))
  }
}

module.exports = authorization
```

###  Example Protected Route

```js
// server/routes/booking.js (snippet)
router.get('/', (req, res) => {
  const sql = `
    SELECT 
      b.id, b.fromDate, b.toDate, b.total, b.createdTimestamp,
      p.title, p.profileImage
    FROM bookings b, property p
    WHERE b.userId = ? AND b.propertyId = p.id
  `
  pool.query(sql, [req.userId], (error, data) => {
    res.send(result.createResult(error, data))
  })
})
```

### 🖼 File Uploads

* Multer is used in `property` and `category` routes to upload images.
* Uploaded files are stored in `server/uploads/`.
* Static serving:

```js
app.use('/uploads', express.static('uploads'))
```

---

##  Frontend – Key Parts

###  API Instance & Axios Interceptor

```js
// client/src/config.js
export const config = {
  serverURL: 'http://localhost:4000',
}
```

```js
// client/src/services/api.js
import axios from 'axios'
import { config } from '../config'

const api = axios.create({
  baseURL: config.serverURL,
})

api.interceptors.request.use((req) => {
  const token = sessionStorage.getItem('token')
  if (token) {
    req.headers.Authorization = `Bearer ${token}`
  }
  return req
})

export default api
```

###  Redux Toolkit – Wishlist Slice

```js
// client/src/features/wishlist.slice.js
import { createSlice } from '@reduxjs/toolkit'

export const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: [],
  },
  reducers: {
    addToWishlist: (state, action) => {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id
      )
      if (index === -1) {
        state.items.push(action.payload)
      }
    },
    removeFromWishlist: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload.id
      )
    },
  },
})

export const { addToWishlist, removeFromWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
```

###  Store

```js
// client/src/store.js
import { configureStore } from '@reduxjs/toolkit'
import wishlistReducer from './features/wishlist.slice'

export const store = configureStore({
  reducer: {
    wishlist: wishlistReducer,
  },
})
```

###  Wrapping the App

```jsx
// client/src/main.jsx
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './store'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Provider>
)
```

---

##  Authentication Flow (JWT)

1. User logs in with **email + password**.
2. Backend validates credentials and returns `{ firstName, lastName, token }`.
3. Frontend stores token & user info in `sessionStorage`.
4. Axios interceptor automatically attaches `Authorization: Bearer <token>` to every request.
5. Authorization middleware on backend verifies token and sets `req.userId`.
6. Protected routes (e.g. `/property/my`, `/booking`) use `req.userId` to fetch user-specific data.

---

##  Setup & Installation

###  Clone Repo

```bash
git clone https://github.com/<your-username>/myairbnb-node-react.git
cd myairbnb-node-react
```

###  Backend Setup

```bash
cd server
npm install
```

* Create MySQL database:

```sql
CREATE DATABASE airbnb_db;
```

* Create required tables (`user`, `category`, `property`, `bookings`).

  > You can later add a `schema.sql` file and reference it here.

* Update DB credentials in `server/db/db.js` if needed.

Run backend:

```bash
node server.js
# or
npm start   # if you add a start script
```

Backend URL: `http://localhost:4000`

###  Frontend Setup

```bash
cd ../client
npm install
npm run dev
```

* Vite dev server will start (e.g. `http://localhost:5173`).
* Frontend is configured to call backend at `http://localhost:4000`.

---

##  Usage Flow

1. Register a new user.
2. Login → you are redirected to `/home/properties`.
3. Browse properties and search by title.
4. View property details, amenities & price.
5. Choose dates and **Reserve** the property.
6. Check **My Bookings** for all your reservations.
7. Use **My Properties** to add & manage your own listings.
8. Add/remove properties from **Wishlist**.
9. Update your profile details from the Profile page.

---

##  Future Improvements

* Reviews & ratings per property
* Filters for price, location, and amenities
* Deploy backend & frontend (Render / Railway / Netlify / Vercel / Vercel+Railway)
* `.env` for secrets (DB credentials, JWT secret)
* Role-based access (Admin vs User)
* Email notifications on booking (via Nodemailer)

---

##  What I Learned

* Building a **full-stack app** with React + Node + MySQL
* Implementing **JWT-based authentication** with Express middleware
* Managing **global state** using Redux Toolkit and React-Redux
* Using **Axios interceptors** for centralized auth handling
* Handling **file uploads** with Multer and serving static files
* Structuring a real-world project with clear separation of **frontend** and **backend**

```
```
