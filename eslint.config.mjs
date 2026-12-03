// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    rules: {
      // Don't turn empty tags like <div></div> into <div /> on save
      'vue/html-self-closing': 'off',
    },
  },
)
