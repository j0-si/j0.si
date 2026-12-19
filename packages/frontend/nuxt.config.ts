// https://nuxt.com/docs/api/configuration/nuxt-config

import { useNuxt } from 'nuxt/kit'
import tailwindcss from '@tailwindcss/vite'
import prodRuntimeConfig from './config'
import devRuntimeConfig from './config.dev'

const config = process.env.NODE_ENV === "production" ?
  prodRuntimeConfig : devRuntimeConfig;

export default defineNuxtConfig({
  devtools: { enabled: true },

  css: [
    "~/assets/main.css",
  ],

  fonts: {
    defaults: {
      weights: ['400 700'],
      styles: ['normal', 'italic'],
      subsets: [
        'cyrillic-ext',
        'cyrillic',
        'greek-ext',
        'greek',
        'vietnamese',
        'latin-ext',
        'latin',
      ]
    },
  },

  devServer: {
    port: devRuntimeConfig.port
  },

  runtimeConfig: {
    public: {
      serviceName: config.serviceName,

      frontendHost: config.frontendHost,
      backendHost: config.backendHost,
    }
  },

  srcDir: "app/",

  vite: {
    plugins: [
      tailwindcss(),
    ]
  },

  modules: [
    '@nuxt/fonts', 
    '@nuxt/icon',
    '@vueuse/nuxt/module',
  ],

  hooks: {
    'modules:done'() {
      useNuxt().hook('components:extend', components => {
        const icon = components.find(component => component.pascalName === 'Icon')
        if (!icon) throw new Error('@nuxt/icon did not register the Icon component')
        // Avoid Nuxt's broken global LazyIcon import; page-level auto-imports still work.
        icon.global = false
      })
    },
  },

  app: {
    head: {
      title: config.title || "",
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
})