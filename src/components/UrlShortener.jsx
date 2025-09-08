import React, { useState } from "react";
import { saveUrl } from "../utils/storage";

function UrlShortener() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  function generateCode() {
    return Math.random().toString(36).substring(2, 8);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!url.startsWith("http")) {
      alert("Please enter a valid URL (must start with http/https)");
      return;
    }

    const code = generateCode();
    saveUrl(code, url);
    setShortUrl(window.location.origin + "/" + code);
  }

  return (
    <div className="shortener-page">
      <div className="card">
        <h2>Shorten Your URL 🔗</h2>
        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            placeholder="Enter a long URL here..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="input"
          />
          <button type="submit" className="btn-primary">Shorten</button>
        </form>

        {shortUrl && (
          <div className="result-box">
            <p>Your shortened link:</p>
            <a href={shortUrl} className="short-link">{shortUrl}</a>
          </div>
        )}
      </div>
    </div>
  );
}

export default UrlShortener;
