import type { Book } from '../types';

interface BookItemProps {
  book: Book;
  isSelected: boolean;
  onSelect: (bookId: string) => void;
  onToggleStatus: (bookId: string) => void;
}

function BookItem({ book, isSelected, onSelect, onToggleStatus }: BookItemProps) {
  return (
    <article className={`book-item${isSelected ? ' selected' : ''}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
        <div>
          <h3 style={{ margin: '0 0 6px' }}>{book.title}</h3>
          <p style={{ margin: 0, color: '#475569' }}>{book.author}</p>
        </div>
        <span className={`status-pill status-${book.status}`}>
          {book.status === 'available' ? 'Disponible' : 'Emprunté'}
        </span>
      </div>
      <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button type="button" className="button button-secondary" onClick={() => onSelect(book.id)}>
          {isSelected ? 'Sélectionné' : 'Sélectionner'}
        </button>
        <button type="button" className="button" onClick={() => onToggleStatus(book.id)}>
          {book.status === 'available' ? 'Emprunter' : 'Retourner'}
        </button>
      </div>
    </article>
  );
}

export default BookItem;
