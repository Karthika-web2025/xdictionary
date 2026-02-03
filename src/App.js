import { useState } from "react";

function App() {
  const [words] = useState([
    { word: "React", meaning: "A JavaScript library for building user interfaces." },
    { word: "Component", meaning: "A reusable building block in React." },
    { word: "State", meaning: "An object that stores data for a component." }
  ]);

  const [search, setSearch] = useState("");
  const [result, setResult] = useState("Word not found in the dictionary.");

  const handleSearch = () => {
    const found = words.find(
      (w) => w.word.toLowerCase() === search.toLowerCase()
    );

    if (found) {
      setResult(found.meaning);
    } else {
      setResult("Word not found in the dictionary.");
    }
  };

  return (
    <div>
      <h1>Dictionary App</h1>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search for a word..."
      />

      <button onClick={handleSearch}>Search</button>

      <h3>Definition:</h3>
      <p>{result}</p>
    </div>
  );
}

export default App;
