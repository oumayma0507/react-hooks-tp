import { ThemeProvider } from "./context/ThemeContext";
import { UserProvider } from "./context/UserContext";

import Navbar from "./components/Navbar";
import UserProfile from "./components/UserProfile";
import Notifications from "./components/Notifications";
import NotificationCounter from "./components/NotificationCounter";

import "./App.css";
import "./styles/animations.css";

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <div className="page-wrapper fade-in">
          <Navbar />

          <h1>Application React - TP Hooks</h1>

          <UserProfile />
          <Notifications />
          <NotificationCounter />
        </div>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
