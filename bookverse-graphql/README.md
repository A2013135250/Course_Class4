# 📖 BookVerse GraphQL

Catálogo de libros que demuestra GraphQL fullstack con Next.js. El cliente pide exactamente los campos que necesita, no más — el mismo principio que "GameVerse GraphQL", aplicado aquí a una biblioteca en vez de un catálogo de videojuegos.

---

## Cómo funciona GraphQL en este proyecto

### El problema que resuelve

Con REST recibes todo el objeto. Con GraphQL pides solo lo que necesitas:

```graphql
# REST → siempre devuelve todo
GET /api/books

# GraphQL → solo estos 4 campos viajan por la red
query {
  books {
    id
    title
    rating
    coverImage
  }
}
```

### Flujo de una petición

```
Componente React (useQuery)
    ↓
Apollo Client → POST /api/graphql → GraphQL Yoga
                                         ↓
                                    Resolvers + Prisma
                                         ↓
                                    SQLite (dev.db)
                                         ↓
                              ← JSON con solo los campos pedidos
```

### ¿Qué hace cada pieza?

**Apollo Client** (lado cliente)
- Ejecuta queries/mutations desde componentes React con `useQuery` y `useMutation`
- Cachea respuestas en memoria para evitar peticiones repetidas
- Maneja estados de loading/error automáticamente

**POST /api/graphql** (endpoint)
- Route Handler de Next.js que recibe las peticiones GraphQL
- Acepta queries en el body como JSON: `{ query: "...", variables: {...} }`
- Sirve tanto para GET (GraphiQL IDE) como POST (queries reales)

**GraphQL Yoga** (servidor)
- Servidor GraphQL que parsea y valida las queries
- Ejecuta los resolvers correspondientes según el schema
- Devuelve solo los campos que el cliente pidió

---

## Modelo de datos

```text
Book ──N:M── Author
Book ──N:M── Category
```

- `Book`: id, title, publishedYear, rating, coverImage, available
- `Author`: id, name (un libro puede tener varios autores)
- `Category`: id, name (un libro puede pertenecer a varias categorías)

---

## Ejemplos reales del código

### 1. Schema GraphQL — `app/api/graphql/route.ts`

```graphql
type Book {
  id: ID!
  title: String!
  publishedYear: Int
  rating: Float!
  coverImage: String
  available: Boolean!
  authors: [Author!]!
  categories: [Category!]!
}

type Query {
  books: [Book!]!        # lista completa
  book(id: ID!): Book    # un libro por ID
}

type Mutation {
  toggleAvailability(id: ID!): Book!
}
```

### 2. Query simple — `app/page.tsx`

La lista principal pide solo 4 campos. El servidor nunca envía autores ni categorías:

```tsx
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
```

### 3. Query con variables + Mutation — `app/books/[id]/page.tsx`

El detalle pide campos extra (`authors`, `categories`) y permite marcar disponibilidad:

```tsx
const GET_BOOK = gql`
  query GetBook($id: ID!) {
    book(id: $id) {
      id
      title
      authors { name }
      categories { name }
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
```

---

## Query vs Mutation

| | Query | Mutation |
|---|---|---|
| **Cuándo usar** | Leer datos | Modificar datos |
| **Hook** | `useQuery` | `useMutation` |
| **Se ejecuta** | Al montar el componente | Al llamar la función manualmente |
| **Ejemplo** | `books`, `book(id)` | `toggleAvailability(id)` |

---

## Instalación

```bash
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

- App: `http://localhost:3000`
- GraphiQL IDE: `http://localhost:3000/api/graphql`

---

## 📚 Conceptos de Arquitectura aplicados

- API GraphQL vs REST (over-fetching / under-fetching).
- Separación Schema / Resolvers.
- Capa de acceso a datos con Prisma ORM.
- Relaciones N:M (Book↔Author, Book↔Category).
- Cliente con caché (Apollo InMemoryCache).
- Route Handler de Next.js como puerta de entrada única a la API.
