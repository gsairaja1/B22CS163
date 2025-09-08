import React from "react";
import { getUrls } from "../utils/storage";
import "./App.css";


function UrlStats() {
  const urls = getUrls();

  return (
    <div className="shortener-page">
      <div className="card">
        <h2>📊 URL Statistics</h2>
        {urls.length === 0 ? (
          <p className="subtitle">No URLs shortened yet.</p>
        ) : (
          <ul className="stats-list">
            {urls.map((u, i) => (
              <li key={i}>
                <strong>{u.code}</strong> → {u.originalUrl}  
                <span className="time">
                  ({new Date(u.createdAt).toLocaleString()})
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default UrlStats;
