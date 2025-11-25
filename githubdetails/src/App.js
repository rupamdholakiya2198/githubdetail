import { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);

  const fetchUser = async () => {
    if (!username.trim()) {
      setError("Please enter a GitHub username.");
      setUser(null);
      return;
    }

    setError("");
    setUser(null);

    try {
      const res = await fetch(`https://api.github.com/users/${username}`);
      if (!res.ok) {
        setUser(null);
        setError("User not found.");
        return;
      }
      const data = await res.json();
      setUser(data);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") fetchUser();
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">GitHub User Finder</h2>
        <p className="subtitle">Search a GitHub username to see profile details.</p>

        <div className="search-row">
          <input
            type="text"
            name="username"
            placeholder="e.g. torvalds, gaearon, octocat"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={handleKey}
          />
          <button onClick={fetchUser}>Search</button>
        </div>

        {error && <p className="error">{error}</p>}

        {!user && !error && (
          <p className="empty">No user yet. Try searching for 'octocat'.</p>
        )}

        {user && (
          <div className="user-card">
            <img src={user.avatar_url} alt="avatar" />
            <div className="user-details">
              <h3>
                {user.name} <span className="username">@{user.login}</span>
              </h3>

              <div className="stats">
                <span>📦 {user.public_repos} Repos</span>
                <span>👥 {user.followers} Followers</span>
                <span>➡️ {user.following} Following</span>
              </div>

              <div className="info">
                {user.location && <span>📍 {user.location}</span>}
                {user.company && <span>🏢 {user.company}</span>}
                {user.blog && (
                  <a href={user.blog} target="_blank" rel="noreferrer">
                    🔗 {user.blog}
                  </a>
                )}
                <a href={user.html_url} target="_blank" rel="noreferrer">
                  🔗 View on GitHub
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
