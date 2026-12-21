import type { Note } from '../types/note';

interface NoteCardProps {
  note: Note;
  isRemoving?: boolean;
  onTogglePin: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onCopy: (content: string) => void;
  onDelete: (id: string) => void;
}

function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/** Original QuickNote card preserving exact layout, icons, and classes. */
export function NoteCard({
  note,
  isRemoving = false,
  onTogglePin,
  onToggleComplete,
  onCopy,
  onDelete,
}: NoteCardProps) {
  return (
    <article
      className={`NoteCard ${note.isPinned ? 'Pinned' : ''} ${note.isCompleted ? 'Completed' : ''} ${isRemoving ? 'Removing' : ''}`}
    >
      <p className="NoteBody">{note.content}</p>
      <footer className="NoteFooter">
        <span className="NoteTimestamp">{formatDate(note.createdAt)}</span>
        <div className="CardActions">
          <button
            className={`ActionBtn CompleteBtn ${note.isCompleted ? 'Active' : ''}`}
            title={note.isCompleted ? 'Mark as Active' : 'Mark as Completed'}
            type="button"
            onClick={() => onToggleComplete(note.id)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </button>

          <button
            className={`ActionBtn PinBtn ${note.isPinned ? 'Active' : ''}`}
            title={note.isPinned ? 'Unpin Note' : 'Pin Note'}
            type="button"
            onClick={() => onTogglePin(note.id)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill={note.isPinned ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V5h1a1 1 0 0 0 0-2H8a1 1 0 0 0 0 2h1z" />
            </svg>
          </button>

          <button
            className="ActionBtn CopyBtn"
            title="Copy Text"
            type="button"
            onClick={() => onCopy(note.content)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>
          </button>

          <button
            className="ActionBtn DeleteBtn"
            title="Delete Note"
            type="button"
            onClick={() => onDelete(note.id)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6" />
            </svg>
          </button>
        </div>
      </footer>
    </article>
  );
}
