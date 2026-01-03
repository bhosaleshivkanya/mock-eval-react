import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
import PostList from "./components/PostList";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div style={{
      background: theme === "light" ? "#fff" : "#333",
      color: theme === "light" ? "#000" : "#fff",
      minHeight: "100vh",
      padding: "20px"
    }}>
      <ThemeToggle />
      <PostList />
    </div>
  );
}

export default App;