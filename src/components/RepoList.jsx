function RepoList({ repos }) {
  if (!repos || repos.length === 0) return null;

  return (
    <div className="repo-list">
      <h3>Repositories</h3>

      {repos.slice(0, 5).map((repo) => (
        <div key={repo.id} className="repo-item">
          <a href={repo.html_url} target="_blank">
            {repo.name}
          </a>
        </div>
      ))}
    </div>
  );
}

export default RepoList;