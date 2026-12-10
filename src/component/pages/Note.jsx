import { useState } from 'react'
import './Note.css'

const NOTES_STORAGE_KEY = 'userNotes'

export default function Note() {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [notes, setNotes] = useState(() => {
        return JSON.parse(localStorage.getItem(NOTES_STORAGE_KEY) || '[]')
    })

    const saveNote = (event) => {
        event.preventDefault()

        const trimmedContent = content.trim()
        if (!trimmedContent) return

        const note = {
            id: Date.now(),
            title: title.trim(),
            content: trimmedContent,
        }
        const updatedNotes = [note, ...notes]

        setNotes(updatedNotes)
        localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(updatedNotes))
        setTitle('')
        setContent('')
    }

    const deleteNote = (id) => {
        const updatedNotes = notes.filter((note) => note.id !== id)
        setNotes(updatedNotes)
        localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(updatedNotes))
    }

    return (
        <main className="notes-page">
            <section className="notes-shell" aria-labelledby="notes-title">
                <header className="notes-heading">
                    <span className="notes-eyebrow">YOUR SPACE</span>
                    <h1 id="notes-title">My Notes</h1>
                    <p>Capture an idea and keep it close.</p>
                </header>

                <form className="note-form" onSubmit={saveNote}>
                    <label htmlFor="note-title">Title <span>(optional)</span></label>
                    <input
                        id="note-title"
                        type="text"
                        placeholder="Give your note a title"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                    />

                    <label htmlFor="note-content">Your note</label>
                    <textarea
                        id="note-content"
                        placeholder="Write something you want to remember..."
                        value={content}
                        onChange={(event) => setContent(event.target.value)}
                        required
                    />

                    <button type="submit">Save note <span aria-hidden="true">→</span></button>
                </form>

                <section className="saved-notes" aria-labelledby="saved-notes-title">
                    <div className="saved-notes-heading">
                        <h2 id="saved-notes-title">Saved notes</h2>
                        <span>{notes.length}</span>
                    </div>

                    {notes.length > 0 ? (
                        <div className="notes-grid">
                            {notes.map((note) => (
                                <article className="note-card" key={note.id}>
                                    <div className="note-card-heading">
                                      <h3>{note.title || 'Untitled note'}</h3>
                                      <button
                                        className="note-delete"
                                        type="button"
                                        onClick={() => deleteNote(note.id)}
                                        aria-label={`Delete ${note.title || 'untitled note'}`}
                                      >
                                        Delete
                                      </button>
                                    </div>
                                    <p>{note.content}</p>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <p className="notes-empty">Your saved notes will appear here.</p>
                    )}
                </section>
            </section>
        </main>
    )
}
