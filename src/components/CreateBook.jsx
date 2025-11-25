import { useState } from "react";
import useFetch from "../useFetch";

const CreateBook = () => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    publishedYear: "",
    genre: "",
    language: "",
    country: "",
    rating: "",
    summary: "",
    coverImageUrl: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevValue) => ({
      ...prevValue,
      [name]:
        name === "publishedYear" || name === "rating" ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch(
        "https://books-backend-3rsd4w09k-kaushal-kishores-projects-52ddfca8.vercel.app/books",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );
      if (!response.ok) {
        throw "Failed to add Book";
      }
      const data = await response.json();
      if (data) {
        window.location.reload();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main>
      <h1>Add New Book</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title: </label>
        <input
          type="text"
          onChange={handleChange}
          value={formData.title}
          name="title"
        />
        <br /> <br />
        <label htmlFor="author">Author: </label>
        <input
          type="text"
          onChange={handleChange}
          value={formData.author}
          name="author"
        />
        <br /> <br />
        <label htmlFor="publishedYear">Published Year: </label>
        <input
          type="number"
          onChange={handleChange}
          value={formData.publishedYear}
          name="publishedYear"
        />
        <br /> <br />
        <label htmlFor="genre">Genre: </label>
        <input
          type="text"
          onChange={handleChange}
          value={formData.genre}
          name="genre"
        />
        <br /> <br />
        <label htmlFor="language">Language: </label>
        <input
          type="text"
          onChange={handleChange}
          value={formData.language}
          name="language"
        />
        <br /> <br />
        <label htmlFor="country">Country: </label>
        <input
          type="text"
          onChange={handleChange}
          value={formData.country}
          name="country"
        />
        <br /> <br />
        <label htmlFor="rating">Rating: </label>
        <input
          type="number"
          onChange={handleChange}
          value={formData.rating}
          name="rating"
        />
        <br /> <br />
        <label htmlFor="summary">Summary: </label>
        <input
          type="text"
          onChange={handleChange}
          value={formData.summary}
          name="summary"
        />
        <br /> <br />
        <label htmlFor="coverImageUrl">CoverImage Url: </label>
        <input
          type="text"
          onChange={handleChange}
          value={formData.coverImageUrl}
          name="coverImageUrl"
        />
        <br /> <br />
        <button type="submit">Submit</button>
      </form>
    </main>
  );
};
export default CreateBook;
