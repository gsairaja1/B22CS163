import React, { useState } from "react";
import UrlShortener from "./components/UrlShortener";
import UrlStats from "./components/UrlStats";
import Login from "./components/Login";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("shortener");

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="app-container">
      <header>
        <h1>🔗 React URL Shortener</h1>
      </header>

      <nav className="nav-bar">
        <button
          className={page === "shortener" ? "active" : ""}
          onClick={() => setPage("shortener")}
        >
          Shorten URL
        </button>
        <button
          className={page === "stats" ? "active" : ""}
          onClick={() => setPage("stats")}
        >
          Statistics
        </button>
        <button onClick={() => setUser(null)}>Logout</button>
      </nav>

      <main>
        {page === "shortener" ? <UrlShortener /> : <UrlStats />}
      </main>
    </div>
  );
}

export default App;
