import axios from 'axios';
import type { User } from '../types';

// Backend Integration Guide
// ==========================================
// Currently using localStorage to simulate authentication. For backend integration:
//   1. Uncomment the REAL implementation in each function
//   2. Delete the MOCK implementation
//   3. Token stored in localStorage('nextjob_token'), automatically attached by API layer
// ==========================================

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

// ============ Auth APIs ============

interface AuthResponse {
  token: string;
  user: User;
}

/** Login */
export async function loginApi(email: string, password: string): Promise<AuthResponse> {
  // === MOCK implementation (delete after backend integration) ===
  const users = JSON.parse(localStorage.getItem('nextjob_users') || '{}');
  const saved = users[email];
  if (!saved) throw new Error('User not found');
  if (saved.password !== password) throw new Error('Invalid password');

  const user: User = {
    id: saved.id || Date.now().toString(),
    email,
    basicInfo: saved.basicInfo || {
      desiredJob: '',
      weeklyHours: '10-20',
      region: '서울',
      minWage: 9860,
      visaType: 'D-2',
      koreanLevel: 'beginner',
    },
    applications: saved.applications || [],
    favorites: saved.favorites || [],
    resume: saved.resume,
  };
  const token = 'mock_token_' + Date.now();
  localStorage.setItem('nextjob_token', token);
  localStorage.setItem('nextjob_user', JSON.stringify(user));
  return { token, user };
  // === MOCK implementation end ===

  // === REAL implementation (uncomment for backend integration) ===
  // const res = await api.post('/auth/login', { email, password });
  // localStorage.setItem('nextjob_token', res.data.token);
  // localStorage.setItem('nextjob_user', JSON.stringify(res.data.user));
  // return res.data;
}

/** Register */
export async function registerApi(email: string, password: string): Promise<void> {
  // === MOCK 实现 ===
  const users = JSON.parse(localStorage.getItem('nextjob_users') || '{}');
  if (users[email]) throw new Error('Email already registered');
  users[email] = { password, id: Date.now().toString(), basicInfo: null, applications: [], favorites: [] };
  localStorage.setItem('nextjob_users', JSON.stringify(users));
  // === MOCK implementation end ===

  // === REAL 实现 ===
  // await api.post('/auth/register', { email, password });
}

/** Logout */
export function logoutApi(): void {
  localStorage.removeItem('nextjob_token');
  localStorage.removeItem('nextjob_user');
  // === REAL implementation (for server-side logout) ===
  // await api.post('/auth/logout');
}

/** Update user basic info */
export async function updateBasicInfoApi(info: User['basicInfo']): Promise<void> {
  // === MOCK 实现 ===
  const user = JSON.parse(localStorage.getItem('nextjob_user') || 'null');
  if (!user) return;
  user.basicInfo = info;
  localStorage.setItem('nextjob_user', JSON.stringify(user));

  const users = JSON.parse(localStorage.getItem('nextjob_users') || '{}');
  if (users[user.email]) {
    users[user.email].basicInfo = info;
    localStorage.setItem('nextjob_users', JSON.stringify(users));
  }
  // === MOCK implementation end ===

  // === REAL 实现 ===
  // await api.put('/auth/basic-info', info);
}

/** Save resume */
export async function saveResumeApi(resume: User['resume']): Promise<void> {
  // === MOCK 实现 ===
  const user = JSON.parse(localStorage.getItem('nextjob_user') || 'null');
  if (!user) return;
  user.resume = resume;
  localStorage.setItem('nextjob_user', JSON.stringify(user));
  // === MOCK implementation end ===

  // === REAL 实现 ===
  // await api.put('/auth/resume', resume);
}

export default api;
