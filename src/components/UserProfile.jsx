import { useUser } from "../context/UserContext";

function UserProfile() {
  const { user, toggleConnection } = useUser();

  return (
    <div className="container fade-in card-hover">
      <h2>Profil utilisateur</h2>

      <p>Nom : {user.name}</p>
      <p>Status : {user.connected ? "Connecté" : "Déconnecté"}</p>

      <button onClick={toggleConnection}>
        {user.connected ? "Se déconnecter" : "Se connecter"}
      </button>
    </div>
  );
}

export default UserProfile;
