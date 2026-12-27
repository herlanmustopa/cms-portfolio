// Project sites under the same github.io host share localStorage.
const prefix = import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL
const accessKey = prefix + 'accessToken'
const refreshKey = prefix + 'refreshToken'

export const sessionTokens = {
  access: () => localStorage.getItem(accessKey),
  refresh: () => localStorage.getItem(refreshKey),
  save(accessToken: string, refreshToken: string) {
    localStorage.setItem(accessKey, accessToken)
    localStorage.setItem(refreshKey, refreshToken)
  },
  clear() {
    localStorage.removeItem(accessKey)
    localStorage.removeItem(refreshKey)
  },
}
