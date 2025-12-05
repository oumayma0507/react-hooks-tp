import { useState } from "react";

export default function NotificationCounter() {
  const [readCount, setReadCount] = useState(0);

  const markAsRead = () => {
    setReadCount((prev) => prev + 1);
  };

  const reset = () => {
    setReadCount(0);
  };

  return (
    <div className="card">
      <h3>Notifications lues : {readCount}</h3>

      <div className="counter-buttons">
        <button className="primary" onClick={markAsRead}>
          Marquer une notification lue
        </button>
        <button onClick={reset}>Réinitialiser</button>
      </div>
    </div>
  );
}
