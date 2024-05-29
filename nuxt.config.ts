// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      script: [
        {
          src: 'https://telegram.org/js/telegram-web-app.js',
          type: 'text/javascript',
          defer: true
        }
      ]
    }
  },
  ssr: false,
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  modules: ["@nuxt/image", ['@pinia/nuxt', { autoImports: ['defineStore', 'acceptHMRUpdate'] }],],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  typescript: {
    typeCheck: true
  },
  imports: {
    dirs: ['stores']
  },
  components: {
    global: true,
    dirs: ['~/components']
  },
})
