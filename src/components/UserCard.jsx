function UserCard({ user }) {
  if (!user) return null;

  return (
    <div className="user-card">
      <img src={user.avatar_url} alt="profile" />

      <h2>{user.name}</h2>

      <p>{user.bio}</p>

      <div className="user-info">
        <p>Followers: {user.followers}</p>
        <p>Following: {user.following}</p>
        <p>Repos: {user.public_repos}</p>
      </div>

      <a href={user.html_url} target="_blank">
        View Profile
      </a>
    </div>
  );
}

export default UserCard;