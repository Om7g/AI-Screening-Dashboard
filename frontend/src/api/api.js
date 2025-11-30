import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000
});

export async function uploadResume(file) {
  const fd = new FormData();
  fd.append('resume', file);
  const resp = await api.post('/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
  return resp.data;
}

export async function fetchCandidates(params) {
  const resp = await api.get('/candidates', { params });
  return resp.data;
}

export default api;