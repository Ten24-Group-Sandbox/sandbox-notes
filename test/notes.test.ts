import { strict as assert } from 'node:assert';
import { describe, it } from 'node:test';

import { Notebook } from '../src/notes.ts';

describe('Notebook', () => {
  it('adds a note and lists it first', () => {
    const book = new Notebook();
    book.add('First', 'one');
    const second = book.add('Second', 'two');
    assert.equal(book.list()[0]?.id, second.id);
  });

  it('refuses a note with no title', () => {
    assert.throws(() => new Notebook().add('  ', 'text'), /needs a title/u);
  });
});
