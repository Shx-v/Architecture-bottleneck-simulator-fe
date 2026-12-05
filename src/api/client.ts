import type { ApiErrorResponse, ComponentsResponse, SimulateRequest, SimulationReport } from './types'

// Default matches the backend's dev port. Port 8080 is avoided by default
// since it's intercepted by endpoint-security software on some machines
// (see README) — override with VITE_API_BASE_URL if your backend runs
// elsewhere.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8099'

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })

  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as ApiErrorResponse | null
    throw new ApiError(res.status, body?.error ?? `request to ${path} failed with status ${res.status}`)
  }

  return res.json() as Promise<T>
}

export function getComponents(): Promise<ComponentsResponse> {
  return request<ComponentsResponse>('/api/components')
}

export function simulate(req: SimulateRequest): Promise<SimulationReport> {
  return request<SimulationReport>('/api/simulate', {
    method: 'POST',
    body: JSON.stringify(req),
  })
}
