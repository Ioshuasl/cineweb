import { BrowserRouter } from "react-router-dom";
import Sidebar from "./components/Layout/Sidebar";
import AppRoutes from "./routes";
import "./App.css"; 

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex min-vh-100 bg-light">
        
        <Sidebar />

        <div className="d-flex flex-column flex-grow-1" style={{ maxHeight: "100vh", overflowY: "auto" }}>
          
          <main className="container-fluid p-4">
            <div className="card shadow-sm border-0 p-4 bg-white rounded-3">
               <AppRoutes />
            </div>
          </main>

          <footer className="mt-auto py-3 text-center text-muted border-top bg-white">
            <small>&copy; 2025 CineWeb Admin - Sistema de Gestão</small>
          </footer>
        </div>
        
      </div>
    </BrowserRouter>
  );
}

export default App;