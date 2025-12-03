import api from './api'
import axios from 'axios'
import { config } from '../config'

// public: register (no token needed)
export async function registerUser(firstName, lastName, email, phone, password) {
  const url = `${config.serverURL}/user/register`
  const body = { firstName, lastName, email, phone, password }
  const response = await axios.post(url, body)
  return response.data
}

// public: login (no token needed)
export async function loginUser(email, password) {
  const url = `${config.serverURL}/user/login`
  const body = { email, password }
  const response = await axios.post(url, body)
  return response.data
}

// protected: profile
export async function getProfile() {
  const response = await api.get('/user/profile')
  return response.data
}

export async function updateProfile(firstName, lastName, phone) {
  const body = { firstName, lastName, phone }
  const response = await api.put('/user/profile', body)
  return response.data
}
