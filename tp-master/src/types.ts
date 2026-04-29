export type BookStatus = 'available' | 'borrowed';

export interface Book {
  id: string;
  title: string;
  author: string;
  status: BookStatus;
}

export type BookDictionary = Record<string, Book>;
