// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',

  ssr: false,

  devtools: { enabled: true },

  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss'],

  css: ['~/assets/css/main.css'],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {}
    }
  },

  app: {
    // для GitHub Pages сборка идёт с NUXT_APP_BASE_URL=/<имя-репозитория>/ (см. .github/workflows/deploy-pages.yml)
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    head: {
      title: 'YungFly',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }]
    }
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || '/api',
      socketBase: process.env.NUXT_PUBLIC_SOCKET_BASE || '/',
      // true — статическая демо-версия без бэкенда (GitHub Pages)
      demo: process.env.NUXT_PUBLIC_DEMO === 'true'
    }
  },

  nitro: {
    devProxy: {
      '/api': { target: 'http://127.0.0.1:4000/api', changeOrigin: true },
      '/socket.io': { target: 'http://127.0.0.1:4000/socket.io', changeOrigin: true, ws: true },
      '/vouchers': { target: 'http://127.0.0.1:4000/vouchers', changeOrigin: true }
    }
  },

  devServer: { port: 3000 }
})
