import { useState } from 'react';
import './App.css';
import PostsList from './components/PostsList';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="app-container">
      {/* Navigation Bar con Búsqueda */}
      <nav className="navbar navbar-expand-lg custom-navbar">
        <div className="container">
          <a className="navbar-brand fw-bold text-white d-flex align-items-center" href="#">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-layers-fill me-2" viewBox="0 0 16 16" style={{ color: '#818cf8' }}>
              <path d="M7.765 1.559a.5.5 0 0 1 .47 0l7.5 4a.5.5 0 0 1 0 .882l-7.5 4a.5.5 0 0 1-.47 0l-7.5-4a.5.5 0 0 1 0-.882l7.5-4z"/>
              <path d="m2.125 8.567-1.86.992a.5.5 0 0 0 0 .882l7.5 4a.5.5 0 0 0 .47 0l7.5-4a.5.5 0 0 0 0-.882l-1.86-.992-5.17 2.756a1.5 1.5 0 0 1-1.41 0l-5.17-2.756z"/>
            </svg>
            PublicacionesApp
          </a>
          
          <form className="d-flex ms-auto ms-lg-auto me-lg-0 mt-3 mt-lg-0 w-100 search-form" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group search-group shadow-sm">
              <span className="input-group-text bg-transparent border-0 text-muted" id="search-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-search" viewBox="0 0 16 16">
                  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
                </svg>
              </span>
              <input 
                className="form-control search-input" 
                type="search" 
                placeholder="Buscar por título o contenido..." 
                aria-label="Buscar"
                aria-describedby="search-icon"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </form>
        </div>
      </nav>

      <header className="app-header text-center py-4">
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">Últimas Publicaciones</h1>
          <p className="lead app-subtitle mb-0">Descubre las historias más populares de nuestra red.</p>
        </div>
      </header>
      
      <main className="container pb-5">
         <PostsList searchTerm={searchTerm} />
      </main>
    </div>
  );
}

export default App;
