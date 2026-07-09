import { createYoga, createSchema } from "graphql-yoga";
import { prisma } from "@/lib/prisma";

const typeDefs = /* GraphQL */ `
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

  type Author {
    id: ID!
    name: String!
  }

  type Category {
    id: ID!
    name: String!
  }

  type Query {
    books: [Book!]!
    book(id: ID!): Book
  }

  type Mutation {
    toggleAvailability(id: ID!): Book!
  }
`;

const resolvers = {
  Query: {
    books: () =>
      prisma.book.findMany({
        include: { authors: true, categories: true },
        orderBy: { rating: "desc" },
      }),
    book: (_: unknown, { id }: { id: string }) =>
      prisma.book.findUnique({
        where: { id: parseInt(id) },
        include: { authors: true, categories: true },
      }),
  },
  Mutation: {
    toggleAvailability: async (_: unknown, { id }: { id: string }) => {
      const book = await prisma.book.findUnique({ where: { id: parseInt(id) } });
      if (!book) throw new Error(`Book with id ${id} not found`);
      return prisma.book.update({
        where: { id: parseInt(id) },
        data: { available: !book.available },
        include: { authors: true, categories: true },
      });
    },
  },
};

const { handleRequest } = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
  graphqlEndpoint: "/api/graphql",
  fetchAPI: { Request, Response },
});

export { handleRequest as GET, handleRequest as POST, handleRequest as OPTIONS };
