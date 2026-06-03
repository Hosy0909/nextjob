import { create } from 'zustand';
import type { User } from '../types';
import {
  loginApi,
  registerApi,
  logoutApi,
  updateBasicInfoApi,
  saveResumeApi,
} from '../services/authService';
import {
  toggleFavoriteApi,
  applyJobApi,
  cancelApplicationApi,
} from '../services/api';

interface AppState {
  user: User | null;
  isLoggedIn: boolean;
  favorites: string[];
  applications: string[];

  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  saveBasicInfo: (info: User['basicInfo']) => Promise<void>;
  saveResume: (resume: User['resume']) => Promise<void>;
  toggleFavorite: (jobId: string) => Promise<void>;
  applyJob: (jobId: string) => Promise<void>;
  cancelApplication: (jobId: string) => Promise<void>;
  loadFromStorage: () => void;
}

function loadUser(): User | null {
  const data = localStorage.getItem('nextjob_user');
  return data ? JSON.parse(data) : null;
}

export const useStore = create<AppState>((set, get) => ({
  user: loadUser(),
  isLoggedIn: !!loadUser(),
  favorites: loadUser()?.favorites ?? [],
  applications: loadUser()?.applications ?? [],

  login: async (email, password) => {
    try {
      const { user } = await loginApi(email, password);
      set({ user, isLoggedIn: true, favorites: user.favorites, applications: user.applications });
      return true;
    } catch {
      return false;
    }
  },

  register: async (email, password) => {
    try {
      await registerApi(email, password);
      return true;
    } catch {
      return false;
    }
  },

  logout: () => {
    logoutApi();
    set({ user: null, isLoggedIn: false, favorites: [], applications: [] });
  },

  saveBasicInfo: async (info) => {
    await updateBasicInfoApi(info);
    const user = loadUser();
    if (user) set({ user });
  },

  saveResume: async (resume) => {
    await saveResumeApi(resume);
    const user = loadUser();
    if (user) set({ user });
  },

  toggleFavorite: async (jobId) => {
    const { favorites } = get();
    const isFav = favorites.includes(jobId);
    const newFavs = isFav ? favorites.filter((id) => id !== jobId) : [...favorites, jobId];

    await toggleFavoriteApi(jobId, isFav);

    const user = loadUser();
    if (user) {
      user.favorites = newFavs;
      localStorage.setItem('nextjob_user', JSON.stringify(user));
    }
    set({ favorites: newFavs, user: user ?? get().user });
  },

  applyJob: async (jobId) => {
    const { applications } = get();
    if (applications.includes(jobId)) return;
    await applyJobApi(jobId);
    const newApps = [...applications, jobId];

    const user = loadUser();
    if (user) {
      user.applications = newApps;
      localStorage.setItem('nextjob_user', JSON.stringify(user));
    }
    set({ applications: newApps, user: user ?? get().user });
  },

  cancelApplication: async (jobId) => {
    await cancelApplicationApi(jobId);
    const { applications } = get();
    const newApps = applications.filter((id) => id !== jobId);

    const user = loadUser();
    if (user) {
      user.applications = newApps;
      localStorage.setItem('nextjob_user', JSON.stringify(user));
    }
    set({ applications: newApps, user: user ?? get().user });
  },

  loadFromStorage: () => {
    const user = loadUser();
    if (user) {
      set({ user, isLoggedIn: true, favorites: user.favorites, applications: user.applications });
    }
  },
}));
