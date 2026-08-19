import { useEffect, useReducer, useState } from "react";
import { SearchBar } from "./components/SearchBar";
import { ItemList } from "./components/ItemList";
import { CharacterModal } from "./components/CharacterModal";
import { useFetch } from "./hooks/useFetch";
import { useTheme } from "./contexts/ThemeContext";
import type { Character, CharacterListResponse } from "./types/api";

const API_BASE = "https://rickandmortyapi.com/api/character";

interface QueryState {
  page: number;
  searchTerm: string;
}

type QueryAction =
  | { type: "SET_SEARCH"; payload: string }
  | { type: "NEXT_PAGE" }
  | { type: "PREV_PAGE" }
  | { type: "RESET_PAGE" };

function queryReducer(state: QueryState, action: QueryAction): QueryState {
  switch (action.type) {
    case "SET_SEARCH":
      return { ...state, searchTerm: action.payload, page: 1 };
    case "NEXT_PAGE":
      return { ...state, page: state.page + 1 };
    case "PREV_PAGE":
      return { ...state, page: Math.max(1, state.page - 1) };
    case "RESET_PAGE":
      return { ...state, page: 1 };
    default:
      return state;
  }
}

function buildUrl(state: QueryState): string {
  const params = new URLSearchParams();
  params.set("page", String(state.page));
  if (state.searchTerm.trim()) params.set("name", state.searchTerm.trim());
  return `${API_BASE}/?${params.toString()}`;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [query, dispatch] = useReducer(queryReducer, { page: 1, searchTerm: "" });
  const [searchInput, setSearchInput] = useState("");
  const [selected, setSelected] = useState<Character | null>(null);

  // Debounce the search box so we don't fire a request on every keystroke.
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch({ type: "SET_SEARCH", payload: searchInput });
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const url = buildUrl(query);
  const state = useFetch<CharacterListResponse>(url);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Rick &amp; Morty Explorer</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "🌙 Dark mode" : "☀️ Light mode"}
        </button>
      </header>

      <div className="controls">
        <SearchBar
          value={searchInput}
          onChange={setSearchInput}
          placeholder="Search by name (e.g. Rick, Morty, Summer)..."
        />
      </div>

      {state.status === "loading" && <p className="status-msg">Loading characters…</p>}

      {state.status === "error" && (
        <p className="status-msg error">
          {state.error.includes("404")
            ? "No characters match that search."
            : `Something went wrong: ${state.error}`}
        </p>
      )}

      {state.status === "success" && (
        <>
          <ItemList items={state.data.results} onSelect={setSelected} />

          <div className="pagination">
            <button
              onClick={() => dispatch({ type: "PREV_PAGE" })}
              disabled={!state.data.info.prev}
            >
              ← Prev
            </button>
            <span>
              Page {query.page} of {state.data.info.pages}
            </span>
            <button
              onClick={() => dispatch({ type: "NEXT_PAGE" })}
              disabled={!state.data.info.next}
            >
              Next →
            </button>
          </div>
        </>
      )}

      <CharacterModal character={selected} onClose={() => setSelected(null)} />

      <footer className="app-footer">
        Data from{" "}
        <a href="https://rickandmortyapi.com" target="_blank" rel="noreferrer">
          The Rick and Morty API
        </a>
      </footer>
    </div>
  );
}
