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
      },
      "vue-pdf": {
        commonjs: "vue-pdf",
        commonjs2: "vue-pdf",
        amd: "vue-pdf",
        root: "vuePdf"
      },
      vditor: {
        commonjs: "vditor",
        commonjs2: "vditor",
        amd: "vditor",
        root: "Vditor"
      }
    }
  }
};
