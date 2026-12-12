const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

export class HttpError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'HttpError'
    this.status = status
  }
}

/** Wrapper do Fetch API com tratamento padronizado de falhas HTTP e de conexão. */
export async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new Error(
      'Não foi possível conectar à API. Verifique se o JSON Server está em execução.',
    )
  }

  if (!response.ok) {
    throw new HttpError(response.status, `Erro ${response.status}: falha na requisição.`)
  }

  if (response.status === 204) return undefined as T
  return (await response.json()) as T
}
