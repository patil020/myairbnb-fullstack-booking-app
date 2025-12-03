import api from './api'

export async function reserveProperty(propertyId, fromDate, toDate, total) {
  const body = { propertyId, total, fromDate, toDate }
  const response = await api.post('/booking', body)
  return response.data
}

export async function getBookings() {
  const response = await api.get('/booking')
  return response.data
}
