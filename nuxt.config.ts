// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss',  // стили
    '@nuxtjs/i18n',         // мультиязычность
  ],
  runtimeConfig: {
    public: {
      apiBase: process.env.API_BASE || 'http://localhost:8000', 
    },
  },
i18n: {
  vueI18n: './i18n.config.ts',
  locales: [
    {
      code: 'ru',
      iso: 'ru-RU',
      file: 'ru.json',
      name: 'Русский'
    },
    {
      code: 'kk',
      iso: 'kk-KZ',
      file: 'kz.json',
      name: 'Қазақша'
    },
    {
      code: 'en',
      iso: 'en-US',
      file: 'en.json',
      name: 'English'
    }
  ],                    // важный флаг!
  langDir: 'locales',       // где искать JSON
  defaultLocale: 'kk',
  detectBrowserLanguage: false,
  strategy: 'prefix',
}

})
