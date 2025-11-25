import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import ReadBook from "./components/ReadBook";
import CreateBook from "./components/CreateBook";

function App() {
  return (
    <>
      <CreateBook />
      <ReadBook />
    </>
  );
}

export default App;
