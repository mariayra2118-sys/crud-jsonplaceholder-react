// Dirección de nuestra API
const API_URL = 'https://jsonplaceholder.typicode.com/posts'

// Consultar todas las publicaciones
export const getPosts = async () => {

  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Error al consultar las publicaciones')
  }

  const data = await response.json()

  return data
}

// Crear una nueva publicación
export const createPost = async (post) => {

  const response = await fetch(API_URL, {
    method: 'POST',

    headers: {
      'Content-Type': 'application/json'
    },

    body: JSON.stringify(post)
  })

  if (!response.ok) {
    throw new Error('Error al crear la publicación')
  }

  const data = await response.json()

  return data
}
// Actualizar una publicación
export const updatePost = async (id, post) => {

  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',

    headers: {
      'Content-Type': 'application/json'
    },

    body: JSON.stringify(post)
  })

  if (!response.ok) {
    throw new Error('Error al actualizar la publicación')
  }

  const data = await response.json()

  return data
}


export const deletePost = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  })

  if (!response.ok) {
    throw new Error('Error al eliminar la publicación')
  }

  return true
}
