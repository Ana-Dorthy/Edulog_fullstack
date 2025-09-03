import { api } from './firebase';

export const Classes = {
  mine: () => api.get('/classes/mine').then(r => r.data),
  create: (name) => api.post('/classes', { name }).then(r => r.data),
  join: (id) => api.post(`/classes/${id}/join`).then(r => r.data),
  roster: (id) => api.get(`/classes/${id}/roster`).then(r => r.data),
};

export const Tasks = {
  list: (classId) => api.get('/tasks', { params: { classId } }).then(r => r.data),
  create: (payload) => api.post('/tasks', payload).then(r => r.data),
  update: (id, payload) => api.patch(`/tasks/${id}`, payload).then(r => r.data),
  remove: (id) => api.delete(`/tasks/${id}`).then(r => r.data),
};

export const Notes = {
  list: (classId) => api.get('/notes', { params: { classId } }).then(r => r.data),
  create: (payload) => api.post('/notes', payload).then(r => r.data),
};

export const Tests = {
  list: (classId) => api.get('/tests', { params: { classId } }).then(r => r.data),
  create: (payload) => api.post('/tests', payload).then(r => r.data),
  get: (id) => api.get(`/tests/${id}`).then(r => r.data),
};

export const Submissions = {
  mine: () => api.get('/submissions/mine').then(r => r.data),
  byTest: (id) => api.get(`/submissions/by-test/${id}`).then(r => r.data),
  submit: (payload) => api.post('/submissions', payload).then(r => r.data),
};
