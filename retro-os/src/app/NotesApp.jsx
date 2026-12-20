import { useEffect, useState } from "react";
import { SystemIcon } from "../components/Icons";

const STORAGE_KEY = "retroos_notes_v1";

const DEFAULT_NOTES = [
  {
    id: "ideas",
    title: "Ideas",
    icon: "lightbulb",
    mode: "checklist",
    items: [
      { id: "1", text: "Build something amazing", done: true },
      { id: "2", text: "Improve UI/UX", done: false },
      { id: "3", text: "Add more apps", done: false },
      { id: "4", text: "Make it responsive", done: false },
    ],
    body: "",
    updatedAt: "12:40 PM",
  },
  {
    id: "todo",
    title: "Todo",
    icon: "check-square",
    mode: "checklist",
    items: [
      { id: "t1", text: "Test fast dragging across screen", done: true },
      { id: "t2", text: "Try Retro 95 theme in Settings", done: false },
      { id: "t3", text: "Run matrix command in Terminal", done: false },
    ],
    body: "",
    updatedAt: "12:42 PM",
  },
  {
    id: "personal",
    title: "Personal",
    icon: "heart",
    mode: "text",
    items: [],
    body: "RetroOS keeps all your notes inside localStorage right in your browser.\n\nRefresh the page anytime — your notes and window layout stay right where you left them.",
    updatedAt: "12:30 PM",
  },
];

function nowStamp() {
  return new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_NOTES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_NOTES;
  } catch {
    return DEFAULT_NOTES;
  }
}

export function NotesApp() {
  const [notes, setNotes] = useState(loadNotes);
  const [activeId, setActiveId] = useState(() => loadNotes()[0]?.id || "ideas");
  const [newItemText, setNewItemText] = useState("");
  const [showAddTask, setShowAddTask] = useState(false);

  const activeNote = notes.find((n) => n.id === activeId) || notes[0];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // ignore
    }
  }, [notes]);

  const mutateNote = (id, fn) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...fn(n), updatedAt: nowStamp() } : n))
    );
  };

  const handleAddNote = () => {
    const id = `note-${Date.now()}`;
    const newNote = {
      id,
      title: `Note ${notes.length + 1}`,
      icon: "doc",
      mode: "text",
      items: [],
      body: "",
      updatedAt: nowStamp(),
    };
    setNotes((prev) => [...prev, newNote]);
    setActiveId(id);
  };

  const handleDeleteNote = (id) => {
    if (notes.length <= 1) return;
    const remaining = notes.filter((n) => n.id !== id);
    setNotes(remaining);
    if (activeId === id) setActiveId(remaining[0].id);
  };

  const toggleItem = (itemId) => {
    mutateNote(activeNote.id, (n) => ({
      ...n,
      items: n.items.map((it) => (it.id === itemId ? { ...it, done: !it.done } : it)),
    }));
  };

  const addChecklistItem = (e) => {
    e.preventDefault();
    const txt = newItemText.trim();
    if (!txt) return;
    mutateNote(activeNote.id, (n) => ({
      ...n,
      items: [...n.items, { id: String(Date.now()), text: txt, done: false }],
    }));
    setNewItemText("");
    setShowAddTask(false);
  };

  const removeChecklistItem = (itemId) => {
    mutateNote(activeNote.id, (n) => ({
      ...n,
      items: n.items.filter((it) => it.id !== itemId),
    }));
  };

  return (
    <div className="notes-app">
      <aside className="notes-sidebar">
        <div className="notes-list">
          {notes.map((note) => (
            <button
              key={note.id}
              type="button"
              className={`notes-nav-item ${note.id === activeNote.id ? "is-active" : ""}`}
              onClick={() => setActiveId(note.id)}
            >
              <SystemIcon name={note.icon} size={14} />
              <span className="notes-nav-title">{note.title}</span>
            </button>
          ))}
        </div>

        <div className="notes-sidebar-actions">
          <button
            type="button"
            className="notes-icon-btn"
            title="New note"
            onClick={handleAddNote}
          >
            <SystemIcon name="plus" size={14} />
          </button>
          {notes.length > 1 && (
            <button
              type="button"
              className="notes-icon-btn"
              title="Delete active note"
              onClick={() => handleDeleteNote(activeNote.id)}
            >
              <SystemIcon name="trash" size={13} />
            </button>
          )}
        </div>
      </aside>

      <div className="notes-editor">
        <div className="notes-editor-head">
          <input
            type="text"
            className="notes-title-input"
            value={activeNote.title}
            onChange={(e) =>
              mutateNote(activeNote.id, (n) => ({ ...n, title: e.target.value }))
            }
            aria-label="Note title"
          />
          <button
            type="button"
            className="notes-mode-btn"
            title="Switch between Checklist and Text"
            onClick={() =>
              mutateNote(activeNote.id, (n) => ({
                ...n,
                mode: n.mode === "checklist" ? "text" : "checklist",
              }))
            }
          >
            {activeNote.mode === "checklist" ? "Text" : "List"}
          </button>
        </div>

        {activeNote.mode === "checklist" ? (
          <div className="notes-checklist">
            {activeNote.items.map((item) => (
              <div
                key={item.id}
                className={`notes-check-row ${item.done ? "is-done" : ""}`}
              >
                <button
                  type="button"
                  className={`notes-checkbox ${item.done ? "is-checked" : ""}`}
                  onClick={() => toggleItem(item.id)}
                  aria-label={item.done ? "Mark incomplete" : "Mark complete"}
                >
                  {item.done && "✓"}
                </button>
                <span className="notes-check-text" onClick={() => toggleItem(item.id)}>
                  {item.text}
                </span>
                <button
                  type="button"
                  className="notes-check-del"
                  onClick={() => removeChecklistItem(item.id)}
                  aria-label="Remove item"
                >
                  <SystemIcon name="close" size={11} />
                </button>
              </div>
            ))}

            {showAddTask ? (
              <form className="notes-add-form" onSubmit={addChecklistItem}>
                <input
                  type="text"
                  autoFocus
                  placeholder="New checklist item..."
                  value={newItemText}
                  onChange={(e) => setNewItemText(e.target.value)}
                  onBlur={() => {
                    if (!newItemText.trim()) setShowAddTask(false);
                  }}
                />
              </form>
            ) : (
              <button
                type="button"
                className="notes-add-trigger"
                onClick={() => setShowAddTask(true)}
              >
                <SystemIcon name="plus" size={13} />
                <span>Add item</span>
              </button>
            )}
          </div>
        ) : (
          <textarea
            className="notes-textarea"
            placeholder="Start typing your note..."
            value={activeNote.body}
            onChange={(e) =>
              mutateNote(activeNote.id, (n) => ({ ...n, body: e.target.value }))
            }
          />
        )}

        <div className="notes-footer">
          <span className="notes-saved">✓ Last saved: {activeNote.updatedAt}</span>
        </div>
      </div>
    </div>
  );
}
