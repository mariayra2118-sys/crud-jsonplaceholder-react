
import { useState, useEffect } from 'react'
import {
  getPosts,
  createPost,
  updatePost,
  deletePost
} from './services/postService'

function App() {

  // Guardar las publicaciones
  const [posts, setPosts] = useState([])

  // Guardar el título del formulario
  const [title, setTitle] = useState('')

  // Guardar el contenido del formulario
  const [body, setBody] = useState('')

  // Guardar el ID de la publicación que estamos editando
  const [editingId, setEditingId] = useState(null)

  // Controlar la carga
  const [loading, setLoading] = useState(true)

  // Controlar el envío del formulario
  const [creating, setCreating] = useState(false)

  // Guardar mensajes de error
  const [error, setError] = useState('')

  // Consultar publicaciones
  useEffect(() => {

    const loadPosts = async () => {
      try {
        const data = await getPosts()
        setPosts(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadPosts()

  }, [])

  // Crear una publicación
  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validar los campos
    if (!title.trim() || !body.trim()) {
      setError('Debes completar todos los campos')
      return
    }

    try {
      setCreating(true)
      setError('')

      // Enviar la publicación a la API
      const newPost = await createPost({
        title: title,
        body: body,
        userId: 1
      })

      // Agregar la publicación a nuestra lista
      setPosts((currentPosts) => [newPost, ...currentPosts])

      // Limpiar el formulario
      setTitle('')
      setBody('')

    } catch (error) {
      setError(error.message)
    } finally {
      setCreating(false)
    }
  }

  // Cargar una publicación en el formulario
  const handleEdit = (post) => {
    setEditingId(post.id)
    setTitle(post.title)
    setBody(post.body)
    setError('')

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  // Actualizar una publicación
  const handleUpdate = async (e) => {
    e.preventDefault()

    // Validar los campos
    if (!title.trim() || !body.trim()) {
      setError('Debes completar todos los campos')
      return
    }

    try {
      setCreating(true)
      setError('')

      // Enviar los cambios a la API
      const updatedPost = await updatePost(editingId, {
        title: title,
        body: body,
        userId: 1
      })

      // Actualizar la publicación en la lista
      setPosts((currentPosts) =>
        currentPosts.map((post) =>
          post.id === editingId
            ? { ...post, ...updatedPost }
            : post
        )
      )

      // Limpiar el formulario
      setEditingId(null)
      setTitle('')
      setBody('')

    } catch (error) {
      setError(error.message)
    } finally {
      setCreating(false)
    }
  }

  // Eliminar una publicación
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      '¿Estás seguro de que deseas eliminar esta publicación?'
    )

    if (!confirmDelete) {
      return
    }

    try {
      setError('')

      // Enviar solicitud de eliminación a la API
      await deletePost(id)

      // Quitar la publicación de la lista
      setPosts((currentPosts) =>
        currentPosts.filter((post) => post.id !== id)
      )

      // Si estábamos editando esa publicación, limpiar el formulario
      if (editingId === id) {
        setEditingId(null)
        setTitle('')
        setBody('')
      }

    } catch (error) {
      setError(error.message)
    }
  }

  // Cancelar la edición
  const handleCancel = () => {
    setEditingId(null)
    setTitle('')
    setBody('')
    setError('')
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-blue-600 text-center mb-8">
        Gestor de publicaciones
      </h1>

      {/* Formulario para crear o editar publicaciones */}
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md mb-10">

        <h2 className="text-2xl font-bold mb-5">
          {editingId !== null
            ? 'Editar publicación'
            : 'Nueva publicación'}
        </h2>

        <form onSubmit={editingId !== null ? handleUpdate : handleSubmit}>

          <div className="mb-4">
            <label className="block font-medium mb-2">
              Título
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Escribe el título..."
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block font-medium mb-2">
              Contenido
            </label>

            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Escribe el contenido..."
              rows="4"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {error && (
            <p className="text-red-600 mb-4">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={creating}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          >
            {creating
              ? 'Guardando...'
              : editingId !== null
                ? 'Guardar cambios'
                : 'Crear publicación'}
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={handleCancel}
              className="w-full mt-2 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600"
            >
              Cancelar edición
            </button>
          )}

        </form>
      </div>

      {/* Lista de publicaciones */}
      <div className="max-w-7xl mx-auto">

        <h2 className="text-2xl font-bold mb-6">
          Mis publicaciones
        </h2>

        {loading && (
          <p className="text-center">
            Cargando publicaciones...
          </p>
        )}

        {!loading && posts.length === 0 && (
          <p className="text-center text-gray-500">
            No hay publicaciones disponibles.
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {posts.map((post) => (

            <div
              key={post.id}
              className="bg-white p-6 rounded-xl shadow-md"
            >

              <h3 className="text-xl font-bold mb-3">
                {post.title}
              </h3>

              <p className="text-gray-600">
                {post.body}
              </p>

              <span className="text-sm text-blue-600 mt-4 block">
                Publicación #{post.id}
              </span>

              {/* Botones para editar y eliminar */}
              <div className="flex gap-2 mt-4">

                <button
                  onClick={() => handleEdit(post)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
                >
                  Editar
                </button>

                <button
                  onClick={() => handleDelete(post.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  Eliminar
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  )
}

export default App
