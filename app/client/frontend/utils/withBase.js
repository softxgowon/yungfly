// склеивает baseURL приложения (app.baseURL в nuxt.config.ts) с абсолютным путём. нужно, чтобы ссылки и редиректы работали и на корне домена, и в подпапке GitHub Pages (https://<user>.github.io/<repo>/).
export function joinBase(base, path) {
  const b = (base || '/').replace(/\/+$/, '')
  const p = path.startsWith('/') ? path : `/${path}`
  return `${b}${p}` || '/'
}

export function withBase(path) {
  return joinBase(useRuntimeConfig().app.baseURL, path)
}
