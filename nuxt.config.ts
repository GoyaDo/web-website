// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({

  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/content',
    '@vueuse/nuxt',
    '@unocss/nuxt'
  ],

  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  ui: {
    fonts: false
  },
  devServer: {
    port: 3000
  },

  compatibilityDate: '2025-07-15',

  nitro: {
    prerender: {
      routes: [
        '/'
      ],
      crawlLinks: true
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
