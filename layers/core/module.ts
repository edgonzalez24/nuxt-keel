import { defineNuxtModule } from '@nuxt/kit'
import { defu } from 'defu'

// No options yet — fields are added here as features (storage, rate limiting) are implemented.
export type NuxtKeelOptions = object

declare module 'nuxt/schema' {
  interface RuntimeConfig {
    DATABASE_URL: string
    AUTH_SECRET: string
  }
}

export default defineNuxtModule<NuxtKeelOptions>({
  meta: {
    name: '@edgonzalez24/nuxt-keel',
    configKey: 'nuxtKeel',
  },
  defaults: {},
  setup(_options, nuxt) {
    // Mirrors the runtimeConfig block in nuxt.config.ts, which covers layer-mode consumers
    // (extends: [...]). This setup hook only runs in module-mode (modules: [...]), so both
    // paths need the same defaults. Add new keys in both places.
    nuxt.options.runtimeConfig = defu(nuxt.options.runtimeConfig, {
      DATABASE_URL: '',
      AUTH_SECRET: '',
    })
  },
})
