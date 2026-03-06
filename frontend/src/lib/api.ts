import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

export interface ContactFormData {
  name: string
  email: string
  phone?: string
  service: string
  message: string
}

export interface ContactResponse {
  success: boolean
  message: string
}

export async function submitContact(data: ContactFormData): Promise<ContactResponse> {
  const res = await api.post<ContactResponse>('/api/contact', data)
  return res.data
}

export async function getPortfolio() {
  const res = await api.get('/api/portfolio')
  return res.data
}

export async function getServices() {
  const res = await api.get('/api/services')
  return res.data
}
