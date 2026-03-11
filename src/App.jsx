import { useState } from "react";
import Search from "./components/Search";
import UserCard from "./components/UserCard";
import RepoList from "./components/RepoList";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);

  const searchUser = async (username) => {
    const userRes = await fetch(`https://api.github.com/users/${username}`);
    const userData = await userRes.json();

    const repoRes = await fetch(
      `https://api.github.com/users/${username}/repos`
    );
    const repoData = await repoRes.json();

    setUser(userData);
    setRepos(repoData);
  };

  return (
    <div className="app">

      <div className="hero">
        <h1>🔍 GitHub Finder</h1>
        <p>Search any developer profile from GitHub instantly</p>
      </div>

      <Search searchUser={searchUser} />

      <UserCard user={user} />

      <RepoList repos={repos} />

    </div>
  );
}

export default App;