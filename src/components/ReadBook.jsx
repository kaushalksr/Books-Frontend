import { useState } from "react";
import useFetch from "../useFetch";
import { useEffect } from "react";

const ReadBook = () => {
  const { data, loading, error } = useFetch(
    "https://books-backend-3rsd4w09k-kaushal-kishores-projects-52ddfca8.vercel.app/books"
  );
  const [message, setMessage] = useState("");
  const [books, setBooks] = useState([]);

  useEffect(() => {
    if (data) {
      setBooks(data);
    }
  }, [data]);

  const handleDelete = async (bookId) => {
    try {
      const response = await fetch(
        `https://books-backend-3rsd4w09k-kaushal-kishores-projects-52ddfca8.vercel.app/books/${bookId}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        throw "Failed to delete book.";
      }

      setBooks((prevState) => prevState.filter((book) => book._id !== bookId));
      setMessage("Book deleted sucessfully!");
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error ocurred.</p>;

  return (
    <main>
      <h1>All Books</h1>
      <ul>
        {books?.map((book) => (
          <li key={book._id}>
            {book.title}{" "}
            <button onClick={() => handleDelete(book._id)}>Delete</button>{" "}
          </li>
        ))}
      </ul>
      <p>{message}</p>
    </main>
  );
};
export default ReadBook;
