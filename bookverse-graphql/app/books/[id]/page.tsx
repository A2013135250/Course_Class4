"use client";

import { gql, useMutation, useQuery } from "@apollo/client";
import Link from "next/link";
import { useParams } from "next/navigation";

const GET_BOOK = gql`
  query GetBook($id: ID!) {
    book(id: $id) {
      id
      title
      publishedYear
      rating
      coverImage
      available
      authors {
        name
      }
      categories {
        name
      }
    }
  }
`;

const TOGGLE_AVAILABILITY = gql`
  mutation ToggleAvailability($id: ID!) {
    toggleAvailability(id: $id) {
      id
      available
    }
  }
`;

type Book = {
  id: string;
  title: string;
  publishedYear: number | null;
  rating: number;
  coverImage: string | null;
  available: boolean;
  authors: { name: string }[];
  categories: { name: string }[];
};

export default function BookDetail() {
  const params = useParams();
  const id = params.id as string;

  const { data, loading, error } = useQuery<{ book: Book | null }>(GET_BOOK, {
    variables: { id },
  });

  const [toggleAvailability, { loading: toggling }] = useMutation(
    TOGGLE_AVAILABILITY
  );

  if (loading) return <p className="state-msg">Cargando libro...</p>;

  if (error || !data?.book) {
    return (
      <div className="container">
        <p className="state-msg">
          {error ? "Error al cargar" : "Libro no encontrado"}
        </p>
        <Link href="/" className="back-link">
          ← Volver al catálogo
        </Link>
      </div>
    );
  }

  const book = data.book;

  const handleToggle = () => {
    toggleAvailability({ variables: { id: book.id } });
  };

  return (
    <div className="container">
      <Link href="/" className="back-link">
        ← Volver al catálogo
      </Link>

      <div className="detail-layout">
        <img
          className="detail-cover"
          src={book.coverImage ?? undefined}
          alt={book.title}
        />

        <div>
          <h1 className="detail-title">{book.title}</h1>

          <p style={{ color: "var(--text-muted)" }}>
            {book.publishedYear ?? "Año desconocido"} · ⭐{" "}
            {book.rating.toFixed(1)}
          </p>

          <div style={{ margin: "0.8rem 0" }}>
            {book.authors.map((a) => (
              <span key={a.name} className="badge">
                ✍️ {a.name}
              </span>
            ))}
          </div>

          <div>
            {book.categories.map((c) => (
              <span key={c.name} className="badge">
                {c.name}
              </span>
            ))}
          </div>

          <button
            className={`availability-btn ${
              book.available ? "available" : "unavailable"
            }`}
            onClick={handleToggle}
            disabled={toggling}
          >
            {book.available ? "✅ Disponible (marcar prestado)" : "📕 Prestado (marcar disponible)"}
          </button>
        </div>
      </div>
    </div>
  );
}
