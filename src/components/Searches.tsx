import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function Searches() {
  const navigate = useNavigate();
  const { query } = useParams();
  const [input, setInput] = useState("");

  const handleSearch = () => {
    if (input.trim() !== "") {
      navigate(`/search/${input}`);
    }
  };

  return (
    <div>
      <h1>{query ? `Resultados de: ${query}` : "Introduce una búsqueda"}</h1>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleSearch}>Buscar</button>
    </div>
  );
}
