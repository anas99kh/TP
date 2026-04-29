import { useMemo, useState, type FormEvent } from 'react';
import BookList from './components/BookList';
import GenericList from './components/GenericList';
import type { Book, BookDictionary } from './types';

const livresInitiaux: BookDictionary = {
  'book-1': {
    id: 'book-1',
    title: 'Le Petit Prince',
    author: 'Antoine de Saint-Exupéry',
    status: 'available',
  },
  'book-2': {
    id: 'book-2',
    title: '1984',
    author: 'George Orwell',
    status: 'borrowed',
  },
  'book-3': {
    id: 'book-3',
    title: 'La Peste',
    author: 'Albert Camus',
    status: 'available',
  },
};

function recupererLivresDisponibles(dictionnaireLivres: BookDictionary): Book[] {
  return Object.values(dictionnaireLivres).filter(
    (livre) => livre.status === 'available'
  );
}

function App() {
  const [livres, setLivres] = useState<BookDictionary>(livresInitiaux);
  const [idLivreSelectionne, setIdLivreSelectionne] = useState<string | null>(null);
  const [filtreRecherche, setFiltreRecherche] = useState('');
  const [inputTitre, setInputTitre] = useState('');
  const [inputAuteur, setInputAuteur] = useState('');

  const livresDisponibles = useMemo(
    () => recupererLivresDisponibles(livres),
    [livres]
  );

  const livresVisibles = useMemo(() => {
    const filtreNormalise = filtreRecherche.trim().toLowerCase();
    return Object.values(livres).filter((livre) =>
      livre.title.toLowerCase().includes(filtreNormalise)
    );
  }, [livres, filtreRecherche]);

  const livreSelectionne = idLivreSelectionne
    ? livres[idLivreSelectionne]
    : null;

  function ajouterLivre(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const titre = inputTitre.trim();
    const auteur = inputAuteur.trim();

    if (!titre || !auteur) return;

    const nouvelId = `book-${Date.now()}`;

    setLivres((anciensLivres) => ({
      ...anciensLivres,
      [nouvelId]: {
        id: nouvelId,
        title: titre,
        author: auteur,
        status: 'available',
      },
    }));

    setInputTitre('');
    setInputAuteur('');
  }

  function changerStatutLivre(idLivre: string) {
    setLivres((anciensLivres) => {
      const livre = anciensLivres[idLivre];
      if (!livre) return anciensLivres;

      const nouveauStatut: Book['status'] =
        livre.status === 'available' ? 'borrowed' : 'available';

      return {
        ...anciensLivres,
        [idLivre]: {
          ...livre,
          status: nouveauStatut,
        },
      };
    });
  }

  function selectionnerLivre(idLivre: string) {
    setIdLivreSelectionne((ancienId) =>
      ancienId === idLivre ? null : idLivre
    );
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <div>
          <h1>Bibliothèque React + TypeScript</h1>
          <p>
            Gérez les livres, filtrez par titre, sélectionnez un livre et changez son statut.
          </p>
        </div>

        <div style={{ minWidth: 160 }}>
          <div className="status-pill status-available">
            Livres disponibles : {livresDisponibles.length}
          </div>
        </div>
      </header>

      <section className="card" style={{ marginBottom: 24 }}>
        <h2>Ajouter un livre</h2>

        <form onSubmit={ajouterLivre}>
          <input
            value={inputTitre}
            onChange={(e) => setInputTitre(e.target.value)}
            placeholder="Titre"
          />
          <input
            value={inputAuteur}
            onChange={(e) => setInputAuteur(e.target.value)}
            placeholder="Auteur"
          />
          <button type="submit">Ajouter</button>
        </form>
      </section>

      <section className="card">
        <input
          value={filtreRecherche}
          onChange={(e) => setFiltreRecherche(e.target.value)}
          placeholder="Rechercher un livre..."
        />

        <BookList
          books={livresVisibles}
          selectedBookId={idLivreSelectionne}
          onToggleStatus={changerStatutLivre}
          onSelectBook={selectionnerLivre}
        />
      </section>

      {livreSelectionne && (
        <section className="card">
          <h2>Détails du livre</h2>
          <GenericList items={[livreSelectionne]} />
        </section>
      )}
    </main>
  );
}

export default App;
