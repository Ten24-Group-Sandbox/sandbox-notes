/** A note: a title, its text and when it was made. */
export interface Note {
  readonly id: number;
  readonly title: string;
  readonly text: string;
  readonly createdAt: string;
}

/** Notes kept in memory, newest first. */
export class Notebook {
  private readonly notes: Note[] = [];
  private nextId = 1;

  add(title: string, text: string, at: Date = new Date()): Note {
    const trimmed = title.trim();
    if (trimmed.length === 0) throw new Error('A note needs a title.');
    const note: Note = { id: this.nextId++, title: trimmed, text, createdAt: at.toISOString() };
    this.notes.unshift(note);
    return note;
  }

  list(): ReadonlyArray<Note> {
    return [...this.notes];
  }
}
