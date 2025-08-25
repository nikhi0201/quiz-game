import axios from 'axios'


const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'


export const api = axios.create({
baseURL: API_BASE,
headers: { 'Content-Type': 'application/json' }
})


export async function fetchQuestions(params = {}) {
const res = await api.get('/api/questions', { params })
return res.data
}


export async function verifyAnswer(id, choice) {
const res = await api.post('/api/verify', { id, choice })
return res.data
}