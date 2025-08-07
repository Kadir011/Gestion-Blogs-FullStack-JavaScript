import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const BlogDelete = () => {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();
  const URI = `${import.meta.env.VITE_API_URL_BACKEND}/blogs`;

  // Fetch blog title for confirmation
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await axios.get(`${URI}/${id}`);
        setTitle(response.data.title);
      } catch (err) {
        setError(err.response?.data?.message || 'Error al obtener el blog');
        console.error(err);
      }
    };
    fetchBlog();
  }, [id, URI]);

  // Handle blog deletion
  const handleDelete = async () => {
    try {
      await axios.delete(`${URI}/delete/${id}`);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Error al eliminar el blog');
      console.error(err);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Eliminar Blog</h1>

      {error && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-700 mb-4">
          ¿Estás seguro de que deseas eliminar el blog titulado "<strong>{title || 'Cargando...'}</strong>"? Esta acción no se puede deshacer.
        </p>

        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition duration-300"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-300"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogDelete;

