import { createContext, useContext, useState } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: "oumaima bouzayen ",
    connected: false,
  });

  const toggleConnection = () => {
    setUser(prev => ({
      ...prev,
      connected: !prev.connected,
    }));
  };

  return (
    <UserContext.Provider value={{ user, toggleConnection }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
