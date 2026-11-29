const { defineConfig } = require('@vue/cli-service')
const path = require('path')

const repoName = process.env.GH_PAGES_REPO || 'vue-visual-simulator'

module.exports = defineConfig({
    transpileDependencies: true,
    publicPath: process.env.NODE_ENV === 'production' ? `/${repoName}/` : '/',
    outputDir: 'docs',
    configureWebpack: {
      performance: {
        maxAssetSize: 1024 * 1024,
        maxEntrypointSize: 600 * 1024,
      },
    },
    devServer: {
      static: {
        directory: path.resolve(__dirname, 'data'),
        publicPath: '/data',
        watch: false,
      },
    },

    pluginOptions: {
      i18n: {
        locale: 'en',
        fallbackLocale: 'en',
        localeDir: 'locales',
        enableLegacy: true,
        runtimeOnly: false,
        compositionOnly: true,
        fullInstall: true
      }
    }
})
