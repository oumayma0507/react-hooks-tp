import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="navbar fade-in">
      <h2>React Hooks App</h2>

      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "dark" ? "☀️ Mode clair" : "🌙 Mode sombre"}
      </button>
    </div>
  );
}

export default Navbar;
