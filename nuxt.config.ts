// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxtjs/google-fonts",
    "@nuxtjs/strapi",
    "nuxt-og-image",
    '@nuxt/scripts',
    '@pinia/nuxt',
    '@pinia-plugin-persistedstate/nuxt',
    '@nuxtjs/turnstile',
    "nuxt-swiper"
  ],
  runtimeConfig: {
    turnstile: {
      secretKey: process.env.NUXT_TURNSTILE_SECRET_KEY,
    },
    RESEND_API_KEY: process.env.NUXT_RESEND_API_KEY,
    public: {
      targetDate: process.env.NUXT_PUBLIC_TARGET_DATE,
      targetDateUltra: process.env.NUXT_PUBLIC_TARGET_DATE_ULTRA,
      API_CLASSIC_URL: process.env.NUXT_PUBLIC_API_CLASSIC_URL,
      API_ULTRA_URL: process.env.NUXT_PUBLIC_API_ULTRA_URL,
      scripts: {
        metaPixel: {
          id: process.env.NUXT_PUBLIC_META_PIXEL_ID,
        },
      },
    }
  },
  turnstile: {
    siteKey: process.env.NUXT_TURNSTILE_SITE_KEY,
  },
  app: {
    head: {
      charset: 'utf8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'L2 Arena - Lineage 2 Interlude',
      link: [
        { rel: 'icon', type: 'image/png', href: '/logo.png' }
      ],
    }
  },
  googleFonts: {
    // Options
    families: {
      Cinzel: true,
      Inter: true,
      'Special Gothic Expanded One': true,
    }
  },
  scripts: {
    registry: {
      metaPixel: true,
    }
  },
  swiper: {
    // Swiper options
    //----------------------
    // prefix: 'Swiper',
    // styleLang: 'css',
    modules: ['navigation', 'pagination', 'autoplay'], // all modules are imported by default
  }
})
