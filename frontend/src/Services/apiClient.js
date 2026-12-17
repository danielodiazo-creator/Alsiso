const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, '')

if (!API_URL) {
  throw new Error('Falta configurar VITE_API_URL en el frontend.')
}

export async function requestJson(path, options = {}) {
  let response

  try {
    response = await fetch(`${API_URL}${path}`, {
      credentials: 'include',
      ...options,
    })
  } catch {
    throw new Error('No se pudo conectar con la API.')
  }

  const data =
    response.status === 204 ? null : await response.json().catch(() => null)

 if (!response.ok) {
  const validationMessages = Object.values(data?.errors ?? {})
    .flat()
    .filter((message) => typeof message === 'string')

  const message =
    validationMessages.join(' ') ||
    data?.message ||
    data?.title ||
    `Error de la API: ${response.status}`

  throw new Error(message)
}

  return data
}