import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      window.location.href = '/auth';
    }
    return Promise.reject(error);
  }
);

export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  bio?: string;
  company?: string;
  location?: string;
  occupation?: string;
  phone?: string;
  experienceLevel?: string;
  preferredWorkType?: string;
  skills?: string[];
}

export interface Course {
  _id: string;
  name: string;
  code: string;
  description?: string;
  credits: number;
  department?: string;
  instructor?: string;
  semester?: string;
  year?: number;
}

export interface JobOpportunity {
  _id: string;
  title: string;
  company: string;
  description?: string;
  requirements?: string;
  location?: string;
  jobType: 'full-time' | 'part-time' | 'internship' | 'contract' | 'remote';
  salaryRange?: string;
  applicationDeadline?: string;
  applicationUrl?: string;
  contactEmail?: string;
  isActive: boolean;
}

// Auth API
export const authAPI = {
  register: (data: { email: string; password: string; firstName?: string; lastName?: string }) =>
    api.post('/auth/register', data),
  
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  
  getCurrentUser: () =>
    api.get('/auth/me'),
  
  logout: () =>
    api.post('/auth/logout'),
};

// Users API
export const usersAPI = {
  updateProfile: (data: Partial<User>) =>
    api.put('/users/profile', data),
};

// Courses API
export const coursesAPI = {
  getCourses: () =>
    api.get('/courses'),
  
  getEnrollments: () =>
    api.get('/courses/enrollments'),
  
  enrollInCourse: (courseId: string) =>
    api.post('/courses/enroll', { courseId }),
  
  getTimetable: () =>
    api.get('/courses/timetable'),
  
  getAssignments: () =>
    api.get('/courses/assignments'),
  
  submitAssignment: (assignmentId: string, data: { submissionText?: string; fileUrl?: string }) =>
    api.post(`/courses/assignments/${assignmentId}/submit`, data),
};

// Jobs API
export const jobsAPI = {
  getJobs: () =>
    api.get('/jobs'),
  
  createJob: (data: Partial<JobOpportunity>) =>
    api.post('/jobs', data),
  
  applyForJob: (jobId: string, data: { coverLetter?: string; resumeUrl?: string }) =>
    api.post(`/jobs/${jobId}/apply`, data),
  
  getApplications: () =>
    api.get('/jobs/applications'),
  
  getResumes: () =>
    api.get('/jobs/resumes'),
  
  createResume: (data: any) =>
    api.post('/jobs/resumes', data),
};

export default api;