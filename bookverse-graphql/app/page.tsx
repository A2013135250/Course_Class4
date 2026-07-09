"use client";

import { gql, useQuery } from "@apollo/client";
import Link from "next/link";

const GET_BOOKS = gql`
  query GetBooks {
    books {
      id
      title
      rating
      coverImage
      available
    }
  }
`;

type Book = {
  id: string;
  title: string;
  rating: number;
  coverImage: string | null;
  available: boolean;
};

export default function Home() {
  const { loading, error, data } = useQuery<{ books: Book[] }>(GET_BOOKS);

  return (
    <div>
      <header className="header">
        <div className="logo">
          📖 Book<span>Verse</span>
        </div>
        {data && (
          <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
            {data.books.length} libros
          </span>
        )}
      </header>

      <main className="container">
        {loading && <p className="state-msg">Cargando catálogo...</p>}

        {error && (
          <p className="state-msg" style={{ color: "var(--danger)" }}>
            Error al cargar: {error.message}
          </p>
        )}

        {data && (
          <div className="grid">
            {data.books.map((book) => (
              <Link key={book.id} href={`/books/${book.id}`} className="book-card">
                <img
                  className="book-cover"
                  src={book.coverImage ?? undefined}
                  alt={book.title}
                />
                <div className="book-info">
                  <p className="book-title">{book.title}</p>
                  <div className="book-rating">⭐ {book.rating.toFixed(1)}</div>
                  {!book.available && (
                    <span className="badge">No disponible</span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
