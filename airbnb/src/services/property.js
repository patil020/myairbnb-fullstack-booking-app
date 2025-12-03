import api from './api'

export async function deleteProperty(id) {
  const response = await api.delete(`/property/${id}`)
  return response.data
}

export async function getPropertyDetails(id) {
  const response = await api.get(`/property/details/${id}`)
  return response.data
}

export async function getAllProperties(searchTerm = '') {
  let url = '/property'
  if (searchTerm && searchTerm.trim().length > 0) {
    url += `?searchTerm=${encodeURIComponent(searchTerm.trim())}`
  }
  const response = await api.get(url)
  return response.data
}

export async function getMyProperties() {
  const response = await api.get('/property/my')
  return response.data
}

export async function uploadProperty(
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
  image
) {
  const body = new FormData()
  body.append('categoryId', categoryId)
  body.append('title', title)
  body.append('details', details)
  body.append('address', address)
  body.append('contactNo', contactNo)
  body.append('ownerName', ownerName)
  body.append('isLakeView', isLakeView)
  body.append('isTV', isTV)
  body.append('isAC', isAC)
  body.append('isWifi', isWifi)
  body.append('isMiniBar', isMiniBar)
  body.append('isBreakfast', isBreakfast)
  body.append('isParking', isParking)
  body.append('guests', guests)
  body.append('bedrooms', bedrooms)
  body.append('beds', beds)
  body.append('bathrooms', bathrooms)
  body.append('rent', rent)
  body.append('photo', image) // MUST MATCH WITH backend upload.single('photo')

  const response = await api.post('/property', body, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}
