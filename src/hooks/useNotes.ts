import { useEffect, useState } from 'react';
import type { Note, NoteCategory } from '../types/note';

const STORAGE_KEY = 'quick_notes_db';

function loadNotes(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<Partial<Note>>;
    return parsed
      .filter((item): item is Partial<Note> & { id: string; content: string; createdAt: string } =>
        Boolean(item.id && item.content && item.createdAt),
      )
      .map((item) => ({
        id: item.id,
        content: item.content,
        category: item.category ?? 'Personal',
        isPinned: Boolean(item.isPinned),
        isCompleted: Boolean(item.isCompleted),
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
      }));
  } catch {
    return [];
  }
}

/** Manages persisted QuickNote entries in localStorage. */
export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(loadNotes);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const addNote = (content: string, category: NoteCategory) => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      content,
      category,
      isPinned: false,
      isCompleted: false,
      createdAt: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const updateNote = (id: string, content: string, category: NoteCategory) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? { ...note, content, category, updatedAt: new Date().toISOString() }
          : note,
      ),
    );
  };

  const togglePin = (id: string) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, isPinned: !note.isPinned } : note)),
    );
  };

  const toggleComplete = (id: string) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, isCompleted: !note.isCompleted } : note,
      ),
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const clearAll = () => {
    setNotes([]);
  };

  return {
    notes,
    addNote,
    updateNote,
    togglePin,
    toggleComplete,
    deleteNote,
    clearAll,
  };
}
