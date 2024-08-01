// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  build: {
    transpile: ['@vuepic/vue-datepicker']
},
  runtimeConfig: {
    tgBotToken: process.env.TG_BOT_TOKEN || '7224732814:AAEMqHHoHUZrTFQXt1ZtkAmAe7uxZPZzdEA'
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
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

  ssr: true,
  nitro: {
    sourceMap: false,
    prerender: {
      concurrency: 1,
      interval: 0,
      crawlLinks: false,
      retryDelay: 1000,
    }
  },
  css: ['~/assets/css/main.css'],
  modules: ["@nuxt/image", ['@pinia/nuxt', { autoImports: ['defineStore', 'acceptHMRUpdate'] }],],
 

vite: {
  build: {
    target: ['es2015', 'safari14']
  }
},
postcss: {
  plugins: {
    tailwindcss: {},
    autoprefixer: {
      overrideBrowserslist: ['> 0.5%', 'last 2 versions', 'Firefox ESR', 'not dead', 'not IE 11'],
    },
  },
},
  typescript: {
    typeCheck: false
  },
  imports: {
    dirs: ['stores']
  },
  components: {
    global: true,
    dirs: ['~/components']
  },
 
})
