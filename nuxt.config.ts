// https://nuxt.com/docs/api/configuration/nuxt-config
// AZ 11-18-2025: app block below is for deployment in Github have to comment out for local dev
// AZ test 12-28-2026
export default defineNuxtConfig({
   app: {
     baseURL: '/',
     buildAssetsDir: 'assets/'
   },
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui-pro',
    '@nuxt/content',
    '@vueuse/nuxt',
    'nuxt-og-image',
    'motion-v/nuxt'
  ],
  devtools: {
    enabled: false
  },
  css: ['~/assets/css/main.css'],
  future: {
    compatibilityVersion: 4
  },
  compatibilityDate: '2024-11-01',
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
