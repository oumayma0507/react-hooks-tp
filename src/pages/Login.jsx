import { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e) => {
    e.preventDefault();

    if (email && password) {
      onLogin(); // connexion
    }
  };

  return (
    <div className="page-wrapper fade-in">
      <h1>Connexion</h1>

      <form className="container" onSubmit={submit}>
        <label>Email :</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />

        <label>Mot de passe :</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button>Se connecter</button>
      </form>
    </div>
  );
}

export default Login;
