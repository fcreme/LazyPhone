import { create } from 'zustand';
import { storage } from '../utils/storage';

interface SettingsState {
  theme: 'dark';
  fontSize: number;
  showLineNumbers: boolean;
  diffStyle: 'unified' | 'split';
  setFontSize: (size: number) => void;
  setShowLineNumbers: (show: boolean) => void;
  setDiffStyle: (style: 'unified' | 'split') => void;
  loadSettings: () => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  theme: 'dark',
  fontSize: 14,
  showLineNumbers: true,
  diffStyle: 'unified',

  setFontSize: (fontSize) => {
    storage.set('fontSize', fontSize);
    set({ fontSize });
  },

  setShowLineNumbers: (showLineNumbers) => {
    storage.set('showLineNumbers', showLineNumbers);
    set({ showLineNumbers });
  },

  setDiffStyle: (diffStyle) => {
    storage.set('diffStyle', diffStyle);
    set({ diffStyle });
  },

  loadSettings: () => {
    const fontSize = storage.getNumber('fontSize') || 14;
    const showLineNumbers = storage.getBoolean('showLineNumbers') ?? true;
    const diffStyle = (storage.getString('diffStyle') as 'unified' | 'split') || 'unified';
    set({ fontSize, showLineNumbers, diffStyle });
  },
}));
