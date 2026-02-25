import { create } from 'zustand';
import type { Repository, Branch } from '../types/github';

interface RepoState {
  currentRepo: Repository | null;
  currentBranch: string | null;
  branches: Branch[];
  setCurrentRepo: (repo: Repository) => void;
  setCurrentBranch: (branch: string) => void;
  setBranches: (branches: Branch[]) => void;
  clear: () => void;
}

export const useRepoStore = create<RepoState>((set) => ({
  currentRepo: null,
  currentBranch: null,
  branches: [],

  setCurrentRepo: (repo) => set({ currentRepo: repo, currentBranch: repo.default_branch }),
  setCurrentBranch: (branch) => set({ currentBranch: branch }),
  setBranches: (branches) => set({ branches }),
  clear: () => set({ currentRepo: null, currentBranch: null, branches: [] }),
}));
