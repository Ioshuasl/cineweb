import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Layout/Navbar";
import AppRoutes from "./routes";
import "./App.css"; 

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />

        <main className="container-fluid flex-grow-1">
          <AppRoutes />
        </main>

        <footer className="bg-dark text-light text-center py-3 mt-auto">
          <small>&copy; 2025 CineWeb Admin</small>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;