import axios from 'axios'

const api = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
})

export const getApplicants = () => api.get('/applicants')
export const createApplicant = (payload) => api.post('/applicants', payload)
export const deleteApplicant = (id) => api.delete(`/applicants/${id}`)
export const getApplicantProgress = (id) => api.get(`/applicants/${id}/progress`)
export const getInterviewers = () => api.get('/interviewers')
export const createInterviewer = (payload) => api.post('/interviewers', payload)
export const deleteInterviewer = (id) => api.delete(`/interviewers/${id}`)
export const getInterviewRounds = () => api.get('/interview-rounds')
export const createInterviewRound = (payload) => api.post('/interview-rounds', payload)
export const updateInterviewRound = (id, payload) => api.put(`/interview-rounds/${id}`, payload)
export const deleteInterviewRound = (id) => api.delete(`/interview-rounds/${id}`)
export const getInterviewTypes = () => api.get('/interview-types')
export const createInterviewType = (payload) => api.post('/interview-types', payload)
export const getRoles = () => api.get('/roles')
export const createRole = (payload) => api.post('/roles', payload)
export const updateRole = (id, payload) => api.put(`/roles/${id}`, payload)
export const deleteRole = (id) => api.delete(`/roles/${id}`)
export const getBackendStatus = () => api.get('/')
export const deleteInterviewType= (id) => api.delete(`/interview-types/${id}`)

export default api
