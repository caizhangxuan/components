module.exports = {
  productionSourceMap: false,
  configureWebpack: {
    externals: {
      vue: {
        commonjs: "vue",
        commonjs2: "vue",
        amd: "vue",
        root: "Vue"
      },
      "xe-utils": {
        commonjs: "xe-utils",
        commonjs2: "xe-utils",
        amd: "xe-utils",
        root: "XEUtils"
      },
      mammoth: {
        commonjs: "mammoth",
        commonjs2: "mammoth",
        amd: "mammoth",
        root: "mammoth"
      }
    }
  }
};
