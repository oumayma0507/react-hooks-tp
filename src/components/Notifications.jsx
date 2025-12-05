import { useState } from "react";

function Notifications() {
  const [notifications] = useState([
    "Bienvenue dans l'application !",
    "Nouveau message reçu",
    "Mise à jour disponible",
  ]);

  return (
    <div className="container fade-in card-hover">
      <h2>Notifications</h2>
      <ul>
        {notifications.map((notif, index) => (
          <li key={index}>{notif}</li>
        ))}
      </ul>
    </div>
  );
}

export default Notifications;
