import { useState, type FormEvent, type KeyboardEvent } from 'react';

interface NoteFormProps {
  onAddNote: (content: string) => void;
}

/** Original QuickNote editor form using the project's exact CSS classes. */
export function NoteForm({ onAddNote }: NoteFormProps) {
  const [content, setContent] = useState('');

  const submitNote = () => {
    const trimmed = content.trim();
    if (!trimmed) return;
    onAddNote(trimmed);
    setContent('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitNote();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitNote();
    }
  };

  return (
    <section className="EditorSection">
      <form id="noteForm" className="NoteForm" onSubmit={handleSubmit}>
        <div className="TextareaWrapper">
          <textarea
            id="noteInput"
            className="NoteInput"
            placeholder="Write down your thoughts, ideas, or snippets..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            required
          />
        </div>
        <div className="FormActions">
          <span id="charCounter" className="CharCounter">
            {content.length} {content.length === 1 ? 'character' : 'characters'}
          </span>
          <button id="submitBtn" className="SubmitButton" type="submit">
            <span>Save Note</span>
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
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </form>
    </section>
  );
}
