import axios from 'axios';

// Use environment variable or fallback to localhost for development
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Student API
export const studentAPI = {
    getAll: () => api.get('/students'),
    getById: (id) => api.get(`/students/${id}`),
    create: (student) => api.post('/students', student),
    update: (id, student) => api.put(`/students/${id}`, student),
    delete: (id) => api.delete(`/students/${id}`),
    search: (keyword) => api.get(`/students/search?keyword=${keyword}`)
};

// Course API
export const courseAPI = {
    getAll: () => api.get('/courses'),
    getById: (id) => api.get(`/courses/${id}`),
    create: (course) => api.post('/courses', course),
    update: (id, course) => api.put(`/courses/${id}`, course),
    delete: (id) => api.delete(`/courses/${id}`),
    search: (keyword) => api.get(`/courses/search?keyword=${keyword}`)
};

// Enrollment API
export const enrollmentAPI = {
    getAll: () => api.get('/enrollments'),
    enroll: (enrollment) => api.post('/enrollments', enrollment),
    unenroll: (studentId, courseId) => api.delete(`/enrollments/${studentId}/${courseId}`),
    getByStudent: (studentId) => api.get(`/enrollments/student/${studentId}`),
    getByCourse: (courseId) => api.get(`/enrollments/course/${courseId}`)
};

export default api;
