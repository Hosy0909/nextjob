import axios from 'axios';
import type { Job, Mentor } from '../types';
import { mockJobs, mockMentors } from './mockData';

// Backend Integration Guide
// ==========================================
// This file is the API service layer. All frontend data requests go through here.
// Currently using Mock data. To integrate with a real backend, modify the function implementations.
//
// Each function has two versions: MOCK (currently active) and REAL (commented out).
// Steps to integrate backend:
//   1. Set axios.defaults.baseURL to your backend address
//   2. Uncomment the REAL implementation in each function
//   3. Delete the MOCK implementation
//   4. Adjust field names based on actual API response structure
// ==========================================

const api = axios.create({
  baseURL: '/api', // Change to your backend URL, e.g. http://localhost:8080/api
  timeout: 10000,
});

// Request interceptor - attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nextjob_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ============ Job APIs ============

/** Fetch job list */
export async function fetchJobs(params?: {
  keyword?: string;
  region?: string;
  minWage?: number;
}): Promise<Job[]> {
  // === MOCK implementation (delete after backend integration) ===
  let result = [...mockJobs];
  if (params?.keyword) {
    result = result.filter(
      (j) => j.title.includes(params.keyword!) || j.company.includes(params.keyword!)
    );
  }
  if (params?.region) {
    result = result.filter((j) => j.region === params.region);
  }
  if (params?.minWage) {
    result = result.filter((j) => j.hourlyWage >= params.minWage!);
  }
  return result;
  // === MOCK implementation end ===

  // === REAL implementation (uncomment for backend integration) ===
  // const res = await api.get('/jobs', { params });
  // return res.data;
}

/** Fetch single job detail */
export async function fetchJobById(id: string): Promise<Job | null> {
  // === MOCK 实现 ===
  return mockJobs.find((j) => j.id === id) ?? null;
  // === MOCK implementation end ===

  // === REAL implementation ===
  // const res = await api.get(`/jobs/${id}`);
  // return res.data;
}

// ============ Mentor APIs ============

/** Fetch mentor list */
export async function fetchMentors(): Promise<Mentor[]> {
  // === MOCK 实现 ===
  return mockMentors;
  // === MOCK implementation end ===

  // === REAL implementation ===
  // const res = await api.get('/mentors');
  // return res.data;
}

// ============ Application APIs ============

/** Apply for a job */
export async function applyJobApi(jobId: string): Promise<void> {
  // === MOCK 实现 ===
  console.log('[MOCK] Apply job:', jobId);
  return;
  // === MOCK implementation end ===

  // === REAL implementation ===
  // await api.post(`/jobs/${jobId}/apply`);
}

/** Cancel application */
export async function cancelApplicationApi(jobId: string): Promise<void> {
  // === MOCK 实现 ===
  console.log('[MOCK] Cancel application:', jobId);
  return;
  // === MOCK implementation end ===

  // === REAL implementation ===
  // await api.delete(`/jobs/${jobId}/apply`);
}

/** Fetch user application list */
export async function fetchMyApplications(): Promise<string[]> {
  // === MOCK 实现 ===
  const user = JSON.parse(localStorage.getItem('nextjob_user') || 'null');
  return user?.applications ?? [];
  // === MOCK implementation end ===

  // === REAL implementation ===
  // const res = await api.get('/my/applications');
  // return res.data; // Assume returns string[]
}

// ============ Favorite APIs ============

/** Toggle job favorite */
export async function toggleFavoriteApi(jobId: string, isFav: boolean): Promise<void> {
  // === MOCK 实现 ===
  console.log('[MOCK]', isFav ? 'Unfavorite' : 'Favorite', jobId);
  return;
  // === MOCK implementation end ===

  // === REAL implementation ===
  // if (isFav) {
  //   await api.delete(`/jobs/${jobId}/favorite`);
  // } else {
  //   await api.post(`/jobs/${jobId}/favorite`);
  // }
}

// ============ Report APIs ============

/** Report suspicious job */
export async function reportJobApi(jobId: string, reason: string): Promise<void> {
  // === MOCK 实现 ===
  console.log('[MOCK] Report:', jobId, reason);
  return;
  // === MOCK implementation end ===

  // === REAL implementation ===
  // await api.post('/reports', { jobId, reason });
}

export default api;
