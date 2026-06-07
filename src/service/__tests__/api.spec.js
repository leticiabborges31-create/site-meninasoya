import { describe, it, expect, beforeEach, vi } from 'vitest'
import axios from 'axios'

vi.mock('axios', () => {
  const interceptors = {
    request: { handlers: [], use(fn) { this.handlers.push(fn) } },
    response: { handlers: [], use(ok, err) { this.handlers.push({ ok, err }) } }
  }
  const instance = {
    interceptors,
    defaults: { baseURL: '' }
  }
  return {
    default: {
      create: vi.fn(() => instance),
      __instance: instance
    }
  }
})

describe('api service', () => {
  let instance

  beforeEach(() => {
    vi.resetModules()
    localStorage.clear()
    instance = axios.__instance
    instance.interceptors.request.handlers = []
    instance.interceptors.response.handlers = []
  })

  it('creates an axios instance with baseURL localhost:8080', async () => {
    await import('@/service/api.js')
    expect(axios.create).toHaveBeenCalledWith({ baseURL: 'http://localhost:8080' })
  })

  it('attaches Authorization header when token exists', async () => {
    await import('@/service/api.js')
    localStorage.setItem('token', 'my-jwt-token')
    const handler = instance.interceptors.request.handlers[0]
    const config = { headers: {} }
    const result = handler(config)
    expect(result.headers.Authorization).toBe('Bearer my-jwt-token')
  })

  it('does not attach Authorization header when no token', async () => {
    await import('@/service/api.js')
    const handler = instance.interceptors.request.handlers[0]
    const config = { headers: {} }
    const result = handler(config)
    expect(result.headers.Authorization).toBeUndefined()
  })

  it('passes through successful responses', async () => {
    await import('@/service/api.js')
    const responseHandler = instance.interceptors.response.handlers[0]
    const response = { status: 200, data: 'ok' }
    expect(responseHandler.ok(response)).toBe(response)
  })

  it('clears auth on 401 response', async () => {
    await import('@/service/api.js')
    localStorage.setItem('token', 'abc')
    localStorage.setItem('logado', 'true')
    localStorage.setItem('usuario', '{"username":"test"}')

    const responseHandler = instance.interceptors.response.handlers[0]
    const error = { response: { status: 401 } }

    await expect(responseHandler.err(error)).rejects.toBe(error)
    expect(localStorage.getItem('token')).toBeNull()
    expect(localStorage.getItem('logado')).toBeNull()
    expect(localStorage.getItem('usuario')).toBeNull()
  })

  it('does not clear auth on non-401 errors', async () => {
    await import('@/service/api.js')
    localStorage.setItem('token', 'abc')
    localStorage.setItem('logado', 'true')

    const responseHandler = instance.interceptors.response.handlers[0]
    const error = { response: { status: 500 } }

    await expect(responseHandler.err(error)).rejects.toBe(error)
    expect(localStorage.getItem('token')).toBe('abc')
    expect(localStorage.getItem('logado')).toBe('true')
  })
})
