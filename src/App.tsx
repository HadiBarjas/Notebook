import { useMemo, useState } from 'react';
import { ConfirmModal } from './components/ConfirmModal';
import { NoteCard } from './components/NoteCard';
import { NoteForm } from './components/NoteForm';
import { ToastContainer } from './components/ToastContainer';
import { useNotes } from './hooks/useNotes';
import type { ToastMessage } from './types/note';

type FilterStatus = 'all' | 'active' | 'pinned' | 'completed';

export default function App() {
  const { notes, addNote, togglePin, toggleComplete, deleteNote, clearAll } = useNotes();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  const [deletingIds, setDeletingIds] = useState<string[]>([]);
  const [isClearingAll, setIsClearingAll] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2500);
  };

  const counts = useMemo(
    () => ({
      all: notes.length,
      active: notes.filter((n) => !n.isCompleted).length,
      pinned: notes.filter((n) => n.isPinned).length,
      completed: notes.filter((n) => n.isCompleted).length,
    }),
    [notes],
  );

  const filteredNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return notes
      .filter((item) => {
        const matchesQuery = item.content.toLowerCase().includes(query);
        if (!matchesQuery) return false;
        if (filterStatus === 'active') return !item.isCompleted;
        if (filterStatus === 'pinned') return item.isPinned;
        if (filterStatus === 'completed') return item.isCompleted;
        return true;
      })
      .sort((a, b) => {
        if (a.isPinned === b.isPinned) {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        return a.isPinned ? -1 : 1;
      });
  }, [notes, searchQuery, filterStatus]);

  const handleAddNote = (content: string) => {
    addNote(content, 'Personal');
    showToast('Note recorded successfully');
  };

  const handleCopy = async (content: string) => {
    await navigator.clipboard.writeText(content);
    showToast('Copied to clipboard');
  };

  const handleDelete = (id: string) => {
    if (deletingIds.includes(id)) return;
    setDeletingIds((prev) => [...prev, id]);
    setTimeout(() => {
      deleteNote(id);
      setDeletingIds((prev) => prev.filter((item) => item !== id));
      showToast('Note removed', 'error');
    }, 240);
  };

  const handleOpenClearModal = () => {
    if (notes.length === 0) {
      showToast('No notes to clear', 'error');
      return;
    }
    setIsClearModalOpen(true);
  };

  const handleConfirmClearAll = () => {
    setIsClearModalOpen(false);
    setIsClearingAll(true);
    setTimeout(() => {
      clearAll();
      setIsClearingAll(false);
      showToast('All notes cleared', 'error');
    }, 240);
  };

  return (
    <>
      <main className="AppWrapper">
        <header className="AppHeader">
          <div className="HeaderBrand">
            <span className="BrandBadge">PRODUCTIVITY</span>
            <h1 className="AppTitle">
              Quick<span>Note</span>
            </h1>
            <p className="AppSubtitle">
              Lightweight, instant notes stored securely in your browser cache
            </p>
          </div>
        </header>

        <NoteForm onAddNote={handleAddNote} />

        <section className="FilterSection">
          <div className="SearchBox">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              id="searchInput"
              className="SearchInput"
              type="text"
              placeholder="Search your saved notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button
            id="clearAllBtn"
            className="ClearAllButton"
            type="button"
            onClick={handleOpenClearModal}
          >
            Clear All
          </button>
        </section>

        <section className="NotesWorkspace">
          <div className="ListHeader">
            <h2>Saved Entries</h2>
            <span id="noteBadgeCount" className="BadgeCount">
              {notes.length} {notes.length === 1 ? 'note' : 'notes'}
            </span>
          </div>

          <div className="FilterTabs">
            {(
              [
                { key: 'all', label: 'All', count: counts.all },
                { key: 'active', label: 'Active', count: counts.active },
                { key: 'pinned', label: 'Pinned', count: counts.pinned },
                { key: 'completed', label: 'Completed', count: counts.completed },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`FilterTab ${filterStatus === tab.key ? 'Active' : ''}`}
                onClick={() => setFilterStatus(tab.key)}
              >
                <span>{tab.label}</span>
                <span className="TabCount">{tab.count}</span>
              </button>
            ))}
          </div>

          <div id="noteList" className="NoteGrid">
            {filteredNotes.length === 0 ? (
              <div className="EmptyState">
                {searchQuery.trim() || filterStatus !== 'all'
                  ? 'No notes matched your filter.'
                  : 'Your notebook is empty. Create your first entry above'}
              </div>
            ) : (
              filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  isRemoving={isClearingAll || deletingIds.includes(note.id)}
                  onTogglePin={togglePin}
                  onToggleComplete={toggleComplete}
                  onCopy={handleCopy}
                  onDelete={handleDelete}
                />
              ))
            )}
          </div>
        </section>
      </main>

      <ConfirmModal
        isOpen={isClearModalOpen}
        onCancel={() => setIsClearModalOpen(false)}
        onConfirm={handleConfirmClearAll}
      />

      <footer className="AppFooter">
        <p>QuickNote &copy; 2026 &mdash; Zero server tracking. Stored locally in your browser</p>
      </footer>

      <ToastContainer toasts={toasts} />
    </>
  );
}
