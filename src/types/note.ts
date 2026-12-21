export type NoteCategory = 'Personal' | 'Work' | 'Ideas' | 'Tasks';

export interface Note {
  id: string;
  content: string;
  category: NoteCategory;
  isPinned: boolean;
  isCompleted: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error';
}

export const NOTE_CATEGORIES: NoteCategory[] = ['Personal', 'Work', 'Ideas', 'Tasks'];
