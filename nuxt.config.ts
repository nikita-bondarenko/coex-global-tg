// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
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
  hooks: {
    'build:before': () => {
      if (process.server) {
        //@ts-ignore
        import('@babel/polyfill');
      }
    }
  },
  ssr: false,
  nitro: {
    sourceMap: false,
    prerender: {
      concurrency: 1,
      interval: 0,
      crawlLinks: false,
      retryDelay: 1000,
    }
  },
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  modules: ["@nuxt/image", ['@pinia/nuxt', { autoImports: ['defineStore', 'acceptHMRUpdate'] }],],
 
  build: {
  transpile: [/node_modules\/.*(module-name).*/],

},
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
