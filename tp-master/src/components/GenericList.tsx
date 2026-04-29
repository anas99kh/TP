import type { ReactNode } from 'react';

interface GenericListProps<T> {
  items: T[];
  renderItem: (item: T) => ReactNode;
  emptyMessage?: string;
}

function GenericList<T>({ items, renderItem, emptyMessage = 'Aucun élément.' }: GenericListProps<T>) {
  if (items.length === 0) {
    return <p>{emptyMessage}</p>;
  }

  return <div className="grid">{items.map((item, index) => <div key={index}>{renderItem(item)}</div>)}</div>;
}

export default GenericList;
