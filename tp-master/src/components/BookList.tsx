import BookItem from './BookItem';
import type { Book } from '../types';

interface BookListProps {
  books: Book[];
  selectedBookId: string | null;
  onSelectBook: (bookId: string) => void;
  onToggleStatus: (bookId: string) => void;
}

function BookList({ books, selectedBookId, onSelectBook, onToggleStatus }: BookListProps) {
  return (
    <div className="grid">
      {books.map((book) => (
        <BookItem
          key={book.id}
          book={book}
          isSelected={book.id === selectedBookId}
          onSelect={onSelectBook}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </div>
  );
}

export default BookList;
