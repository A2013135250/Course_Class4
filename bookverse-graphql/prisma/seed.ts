import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const mockBooks = [
  {
    title: "Cien años de soledad",
    publishedYear: 1967,
    rating: 4.9,
    coverImage: "https://covers.openlibrary.org/b/isbn/0060883286-L.jpg",
    authors: ["Gabriel García Márquez"],
    categories: ["Realismo mágico", "Novela"],
  },
  {
    title: "1984",
    publishedYear: 1949,
    rating: 4.8,
    coverImage: "https://covers.openlibrary.org/b/isbn/0451524934-L.jpg",
    authors: ["George Orwell"],
    categories: ["Distopía", "Novela"],
  },
  {
    title: "El nombre del viento",
    publishedYear: 2007,
    rating: 4.7,
    coverImage: "https://covers.openlibrary.org/b/isbn/0756404746-L.jpg",
    authors: ["Patrick Rothfuss"],
    categories: ["Fantasía"],
  },
  {
    title: "Sapiens: De animales a dioses",
    publishedYear: 2011,
    rating: 4.6,
    coverImage: "https://covers.openlibrary.org/b/isbn/0062316095-L.jpg",
    authors: ["Yuval Noah Harari"],
    categories: ["Ensayo", "Historia"],
  },
  {
    title: "Fundación",
    publishedYear: 1951,
    rating: 4.7,
    coverImage: "https://covers.openlibrary.org/b/isbn/0553293357-L.jpg",
    authors: ["Isaac Asimov"],
    categories: ["Ciencia ficción"],
  },
  {
    title: "El código Da Vinci",
    publishedYear: 2003,
    rating: 4.0,
    coverImage: "https://covers.openlibrary.org/b/isbn/0307474275-L.jpg",
    authors: ["Dan Brown"],
    categories: ["Thriller", "Novela"],
  },
  {
    title: "Buenos presagios",
    publishedYear: 1990,
    rating: 4.6,
    coverImage: "https://covers.openlibrary.org/b/isbn/0060853980-L.jpg",
    authors: ["Terry Pratchett", "Neil Gaiman"],
    categories: ["Fantasía", "Comedia"],
  },
  {
    title: "Los pilares de la Tierra",
    publishedYear: 1989,
    rating: 4.8,
    coverImage: "https://covers.openlibrary.org/b/isbn/0451166892-L.jpg",
    authors: ["Ken Follett"],
    categories: ["Novela histórica"],
  },
  {
    title: "Dune",
    publishedYear: 1965,
    rating: 4.9,
    coverImage: "https://covers.openlibrary.org/b/isbn/0441013597-L.jpg",
    authors: ["Frank Herbert"],
    categories: ["Ciencia ficción"],
  },
  {
    title: "El hobbit",
    publishedYear: 1937,
    rating: 4.8,
    coverImage: "https://covers.openlibrary.org/b/isbn/0547928227-L.jpg",
    authors: ["J.R.R. Tolkien"],
    categories: ["Fantasía", "Novela"],
  },
];

async function main() {
  console.log("📚 Sembrando catálogo de libros...");

  for (const book of mockBooks) {
    await prisma.book.create({
      data: {
        title: book.title,
        publishedYear: book.publishedYear,
        rating: book.rating,
        coverImage: book.coverImage,
        available: true,
        authors: {
          connectOrCreate: book.authors.map((name) => ({
            where: { name },
            create: { name },
          })),
        },
        categories: {
          connectOrCreate: book.categories.map((name) => ({
            where: { name },
            create: { name },
          })),
        },
      },
    });
  }

  console.log(`✅ ${mockBooks.length} libros guardados en la base de datos`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
