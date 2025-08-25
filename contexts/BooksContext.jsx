// contexts/BooksContext.jsx
import { createContext, useEffect, useState } from "react";
import { databases, client } from "../lib/appwrite";
import { ID, Permission, Query, Role } from "react-native-appwrite";
import { useUser } from "../hooks/useUser";

const DATABASE_ID = "68a45b83002c043ffb91";
const COLLECTION_ID = "68a45bac00207db9c7ee";

export const BooksContext = createContext();

export function BooksProvider({ children }) {
  const [books, setBooks] = useState([]);
  const { user } = useUser();

  async function fetchBooks() {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        COLLECTION_ID,
        [Query.equal("userId", user.$id)]
      );
      setBooks(response.documents);
    } catch (error) {
      console.error("fetchBooks error:", error.message);
    }
  }

  async function fetchBookById(id) {
    try {
      const book = await databases.getDocument(
        DATABASE_ID,
        COLLECTION_ID,
        id
      );
      return book;
    } catch (error) {
      console.error("fetchBookById error:", error.message);
    }
  }

  async function createBook(data) {
    try {
      const newBook = await databases.createDocument(
        DATABASE_ID,
        COLLECTION_ID,
        ID.unique(),
        { ...data, userId: user.$id },
        [
          Permission.read(Role.user(user.$id)),
          Permission.update(Role.user(user.$id)),
          Permission.delete(Role.user(user.$id)),
        ]
      );
      return newBook;
    } catch (error) {
      console.error("createBook error:", error.message);
    }
  }

  async function deleteBook(id) {
    try {
      await databases.deleteDocument(DATABASE_ID, COLLECTION_ID, id);
    } catch (error) {
      console.error("deleteBook error:", error.message);
    }
  }

  useEffect(() => {
    let unsubscribe;
    const channel = `databases.${DATABASE_ID}.collections.${COLLECTION_ID}.documents`;

    if (user) {
      fetchBooks();

      unsubscribe = client.subscribe(channel, (response) => {
        const { payload, events } = response;

        if (events.some((e) => e.includes("create"))) {
          setBooks((prevBooks) => [...prevBooks, payload]);
        } else if (events.some((e) => e.includes("delete"))) {
          setBooks((prevBooks) =>
            prevBooks.filter((book) => book.$id !== payload.$id)
          );
        } else if (events.some((e) => e.includes("update"))) {
          setBooks((prevBooks) =>
            prevBooks.map((book) => (book.$id === payload.$id ? payload : book))
          );
        }
      });
    } else {
      setBooks([]);
    }

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [user]);

  return (
    <BooksContext.Provider
      value={{ books, fetchBooks, fetchBookById, createBook, deleteBook }}
    >
      {children}
    </BooksContext.Provider>
  );
}
