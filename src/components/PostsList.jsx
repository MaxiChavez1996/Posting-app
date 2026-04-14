import { useState, useEffect } from 'react';

function PostsList({ searchTerm }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Sólo se ejecuta una vez al montar el componente
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        if (!response.ok) {
          throw new Error('La respuesta de red no fue exitosa');
        }
        return response.json();
      })
      .then((data) => {
        // Obtenemos sólo las primeras 10 publicaciones
        setPosts(data.slice(0, 10));
      })
      .catch(() => {
        setError('Ocurrió un error al cargar las publicaciones. Por favor, intenta de nuevo más tarde.');
      })
      .finally(() => {
        // Independientemente de éxito/error, apagamos el estado de carga
        setLoading(false);
      });
  }, []);

  return (
    <div className="posts-container">
      {/* Estado: Error */}
      {error && (
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-exclamation-triangle-fill flex-shrink-0 me-3" viewBox="0 0 16 16">
            <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
          </svg>
          <div>{error}</div>
        </div>
      )}

      {/* Estado: Cargando */}
      {loading && (
        <div className="d-flex flex-column justify-content-center align-items-center py-5">
          <div className="spinner-border text-primary shadow-sm mb-3" role="status" style={{ width: '3rem', height: '3rem', color: '#6366f1' }}>
            <span className="visually-hidden">Cargando publicaciones...</span>
          </div>
          <p className="text-muted fw-medium">Cargando publicaciones...</p>
        </div>
      )}

      {/* Estado: Éxito con Datos */}
      {!loading && !error && (
        <>
          {posts.filter(p => p.title.toLowerCase().includes((searchTerm || '').toLowerCase()) || p.body.toLowerCase().includes((searchTerm || '').toLowerCase())).length === 0 ? (
            <div className="text-center py-5">
              <h4 className="text-muted">No se encontraron publicaciones que coincidan con tu búsqueda.</h4>
            </div>
          ) : (
            <div className="row g-4">
              {posts.filter(p => p.title.toLowerCase().includes((searchTerm || '').toLowerCase()) || p.body.toLowerCase().includes((searchTerm || '').toLowerCase())).map((post) => (
                <div className="col-12 col-md-6 col-lg-4" key={post.id}>
                  <div className="card h-100 post-card shadow-sm">
                    <div className="card-body d-flex flex-column">
                      <span className="badge bg-primary bg-opacity-10 text-primary mb-3 align-self-start rounded-pill px-3 py-2" style={{ color: '#818cf8 !important', backgroundColor: 'rgba(99, 102, 241, 0.1) !important' }}>
                        Post #{post.id}
                      </span>
                      <h5 className="card-title fw-bold mb-3 text-truncate-2">
                        {post.title}
                      </h5>
                      <p className="card-text text-muted flex-grow-1">
                        {post.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default PostsList;
