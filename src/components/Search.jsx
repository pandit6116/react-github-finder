import { useState } from "react";

function Search({ searchUser }) {
  const [username, setUsername] = useState("");

  const handleSearch = () => {
    if (!username) return;
    searchUser(username);
    setUsername("");
  };

  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default Search;