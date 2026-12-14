<template>
  <div :id="id"></div>
</template>

<script>
import Vditor from "vditor";

export default {
  name: "CzxMarkdownEditor",
  props: {
    value: {
      type: String,
      default: ""
    },
    id: {
      type: String,
      required: false,
      default() {
        return (
          "markdown-editor-" +
          +new Date() +
          ((Math.random() * 1000).toFixed(0) + "")
        );
      }
    },
    isHideTools: {
      type: Boolean,
      required: false,
      default: false
    },
    isPin: {
      type: Boolean,
      required: false,
      default: true
    },
    height: {
      type: String,
      required: false,
      default: "70vh"
    },
    minHeight: {
      type: String,
      default: "70vh"
    },
    width: {
      type: String,
      required: false,
      default: "100%"
    },
    mode: {
      type: String,
      required: false,
      default: "sv"
    },
    preview: {
      type: Boolean,
      default: true
    },
    isReadOnly: {
      type: Boolean,
      default: false
    },
    cdn: {
      type: String,
      default: ""
    },
    placeholder: {
      type: String,
      default: "暂无内容"
    },
    maxFileSize: {
      type: Number,
      default: 10
    },
    uploadUrl: {
      type: String,
      default: ""
    },
    linkToImgUrl: {
      type: String,
      default: ""
    },
    uploadFieldName: {
      type: String,
      default: "upfile"
    },
    uploadAccept: {
      type: String,
      default:
        "image/jpg, image/jpeg, image/png, image/svg, image/bmp, image/apng"
    },
    uploadMultiple: {
      type: Boolean,
      default: false
    },
    uploadHeaders: {
      type: Object,
      default: () => ({})
    },
    getUploadHeaders: {
      type: Function,
      default: null
    },
    formatUploadResponse: {
      type: Function,
      default: null
    },
    validateUpload: {
      type: Function,
      default: null
    },
    onAfter: {
      type: Function,
      default: null
    },
    customToolbar: {
      type: Array,
      default: null
    }
  },
  data() {
    return {
      contentEditor: null,
      toolbar: [
        "emoji",
        "headings",
        "bold",
        "italic",
        "strike",
        "link",
        "|",
        "list",
        "ordered-list",
        "check",
        "outdent",
        "indent",
        "|",
        "quote",
        "line",
        "code",
        "inline-code",
        "insert-before",
        "insert-after",
        "|",
        {
          hotkey: "",
          name: "upload",
          tip: "上传图片",
          className: "right"
        },
        "table",
        "|",
        "undo",
        "redo",
        "|",
        "fullscreen",
        "edit-mode",
        "preview",
        "outline"
      ],
      toolbarPreview: ["preview", "outline"]
    };
  },
  mounted() {
    this.init();
  },
  beforeDestroy() {
    try {
      if (
        this.contentEditor &&
        typeof this.contentEditor.destroy === "function"
      ) {
        this.contentEditor.destroy();
      }
    } catch (e) {
      // ignore destroy error when vditor is not fully initialized
    }
  },
  methods: {
    getValue() {
      return this.contentEditor.getValue();
    },
    getHTML() {
      return this.contentEditor.getHTML();
    },
    setValue(value) {
      return this.contentEditor.setValue(value);
    },
    disabled() {
      return this.contentEditor.disabled();
    },
    updateValue(value) {
      this.contentEditor.updateValue(value);
    },
    toPreview() {
      const previewEl =
        this.contentEditor &&
        this.contentEditor.vditor &&
        this.contentEditor.vditor.toolbar &&
        this.contentEditor.vditor.toolbar.elements &&
        this.contentEditor.vditor.toolbar.elements.preview &&
        this.contentEditor.vditor.toolbar.elements.preview.firstElementChild;
      if (!previewEl) return;
      const evt = document.createEvent("Event");
      evt.initEvent("click", true, true);
      previewEl.dispatchEvent(evt);
    },
    resolveHeaders() {
      const dynamicHeaders =
        typeof this.getUploadHeaders === "function"
          ? this.getUploadHeaders()
          : {};
      return Object.assign({}, this.uploadHeaders || {}, dynamicHeaders || {});
    },
    defaultFormatResponse(files, responseText) {
      let data = {};
      try {
        data = JSON.parse(responseText);
      } catch (e) {
        this.$message && this.$message.error("图片上传失败");
        return JSON.stringify({ data: { errFiles: [], succMap: {} } });
      }
      if (data && data.data && data.data.succMap) {
        return JSON.stringify({
          data: {
            errFiles: data.data.errFiles || [],
            succMap: data.data.succMap
          }
        });
      }
      if (
        data &&
        (data.code === "0000" || data.code === 200 || data.code === 0) &&
        data.data
      ) {
        const fileName =
          data.data.fileName ||
          (files && files[0] && files[0].name) ||
          "image";
        const fileUrl =
          data.data.url || data.data.path || data.data.downloadPath || "";
        const succ = {};
        succ[fileName] = fileUrl;
        return JSON.stringify({
          data: {
            errFiles: [],
            succMap: succ
          }
        });
      }
      this.$message && this.$message.error("图片上传失败");
      return JSON.stringify({ data: { errFiles: [], succMap: {} } });
    },
    init() {
      const vm = this;
      const options = {
        height: this.height,
        width: this.width,
        minHeight: this.minHeight,
        toolbarConfig: {
          pin: this.isPin,
          hide: this.isHideTools
        },
        outline: {
          enable: this.preview,
          position: "right"
        },
        placeholder: this.placeholder,
        cache: {
          enable: false
        },
        image: {
          isPreview: false
        },
        toolbar: this.preview
          ? this.toolbarPreview
          : this.isReadOnly
            ? this.toolbarPreview
            : this.customToolbar || this.toolbar,
        after: () => {
          this.contentEditor.setValue(this.value);
          if (typeof this.onAfter === "function") {
            this.onAfter(this.contentEditor);
          }
          this.$emit("ready", this.contentEditor);

          const rootEl = this.$el;
          if (this.preview) {
            this.toPreview();
            if (rootEl) {
              const outLine = rootEl.querySelector(".vditor-outline__content");
              const outLineWrap = rootEl.querySelector(".vditor-outline");
              if (outLine && outLine.childNodes.length > 0) {
                outLine.classList.add("vditor-toolbar--pin");
                if (outLineWrap) {
                  outLineWrap.classList.add("vditor-toolbar--pin");
                }
              } else if (outLineWrap) {
                outLineWrap.style.display = "none";
              }
              const toolbarEl = rootEl.querySelector(".vditor-toolbar");
              if (toolbarEl) {
                toolbarEl.style.display = "none";
              }
            }
          }

          this.$nextTick(() => {
            if (this.isReadOnly) {
              this.contentEditor.disabled();
              const ele = rootEl
                ? rootEl.querySelector(
                    '.vditor-ir pre.vditor-reset[contenteditable="false"]'
                  )
                : null;
              if (ele) {
                ele.style.opacity = 1;
                ele.style.cursor = "default";
              }
            }
          });
        },
        mode: this.mode,
        preview: {
          mode: "both",
          actions: []
        },
        upload: {
          accept: this.uploadAccept,
          url: this.uploadUrl,
          multiple: this.uploadMultiple,
          fieldName: this.uploadFieldName,
          max: this.maxFileSize * 1024 * 1024,
          headers: this.resolveHeaders(),
          linkToImgUrl: this.linkToImgUrl || this.uploadUrl,
          filename(name) {
            return name
              .replace(/[^(a-zA-Z0-9\u4e00-\u9fa5.)]/g, "")
              .replace(/[?\\/:|<>*[\]()$%{}@~]/g, "")
              .replace(/\s/g, "");
          },
          validate(files) {
            if (typeof vm.validateUpload === "function") {
              return vm.validateUpload(files);
            }
            if (!files || !files.length) return true;
            const isLtMax = files[0].size / 1024 / 1024 < vm.maxFileSize;
            if (!isLtMax) {
              vm.$message &&
                vm.$message.error(
                  `上传图片大小不能超过 ${vm.maxFileSize}MB!`
                );
              return false;
            }
            return true;
          },
          format(files, responseText) {
            if (typeof vm.formatUploadResponse === "function") {
              return vm.formatUploadResponse(files, responseText);
            }
            return vm.defaultFormatResponse(files, responseText);
          },
          error(msg) {
            vm.$emit("uploadError", msg);
          }
        }
      };

      if (this.cdn) {
        options.cdn = this.cdn;
      }

      this.contentEditor = new Vditor(this.id, options);
    },
    special() {
      const outlineElement = document.getElementById("outline");
      const contentEl =
        (this.$el && this.$el.querySelector(".vditor-outline__content")) ||
        document.getElementsByClassName("vditor-outline__content")[0];
      if (contentEl && outlineElement) {
        Vditor.outlineRender(contentEl, outlineElement);
      }
    }
  }
};
</script>

<style scoped>
::v-deep .vditor-ir .vditor-reset {
  padding: 10px 10px !important;
}
::v-deep .vditor-wysiwyg .vditor-reset {
  padding: 10px 10px !important;
}
::v-deep .vditor-toolbar {
  padding-left: 5px !important;
}
::v-deep .vditor-preview > .vditor-reset {
  margin: 0;
  max-width: 100% !important;
}
::v-deep .editOutline {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 20px;
  z-index: 2;
  overflow: auto;
}
::v-deep .vditor-preview {
  background-color: #fff !important;
  border-left: none;
}
::v-deep .vditor {
  border-right: none;
  border-bottom: none;
}
::v-deep .vditor-outline--right {
  border-left: none;
}
::v-deep .vditor-outline__content {
  border-left: 1px solid #d1d5da;
}
::v-deep .text-color {
  background-color: yellow;
}
</style>
