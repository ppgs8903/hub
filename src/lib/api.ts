import axios from 'axios'

// Axios instance for static assets (same-origin, base path aware)
export const api = axios.create({ baseURL: '/certfolio/', timeout: 30000 })

export async function downloadWithProgress(path: string, filename: string, onProgress: (pct: number) => void) {
  const res = await api.get(path, {
    responseType: 'blob',
    onDownloadProgress: (e) => {
      if (e.total) onProgress(Math.round((e.loaded / e.total) * 100))
    },
  })
  const url = URL.createObjectURL(res.data as Blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
