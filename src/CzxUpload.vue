<script>
/**
 * 文件/图片上传组件
 *
 * @receive
 *  upUrl         String        上传的地址
 *  upHeader      Object        网络请求的请求头，一般是放token认证
 *  upExtraData   Object        除了文件的额外的一些字段
 *  limit                   Number        文件限制数量
 *  tipText                 String        提示文案，支持 {limit} 占位符
 *  fileListAlreday         Array         回显文件列表
 *  maxFileSizeMB           Number        单文件大小限制（MB，validType 为 other 时生效）
 *  hideTriggerWhenHasFile  Boolean       有文件时隐藏上传触发器
 *
 * @return
 *  handleImgList     event     上传成功后文件列表变化
 *  uploadSuccess     event     上传成功回调
 *  fileChange        event     文件选择/移除变化
 *  downloadFile      event     点击下载文件
 */
export default {
  name: "CzxUpload",
  props: {
    upUrl: {
      type: String,
      default: ""
    },
    upHeader: {
      type: Object,
      default: () => ({})
    },
    upExtraData: {
      type: Object,
      default: () => ({})
    },
    limit: {
      type: Number,
      default: 3
    },
    validType: {
      type: [String, Array],
      default: "other"
    },
    uploadTip: {
      type: Boolean,
      default: true
    },
    tipText: {
      type: String,
      default: "最多上传{limit}个文件"
    },
    uploadDisabled: {
      type: Boolean,
      default: false
    },
    listTy: {
      type: String,
      default: "text"
    },
    ifPreview: {
      type: Boolean,
      default: false
    },
    ifDownLoad: {
      type: Boolean,
      default: false
    },
    fileListAlreday: {
      type: Array,
      default: undefined
    },
    maxFileSizeMB: {
      type: Number,
      default: 5
    },
    hideTriggerWhenHasFile: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      dialogImageUrl: "",
      dialogVisible: false,
      fileList: []
    };
  },
  watch: {
    fileListAlreday: {
      handler(n) {
        if (Array.isArray(n)) {
          this.fileList = n.slice();
        }
      },
      deep: true,
      immediate: true
    }
  },
  computed: {
    resolvedTipText() {
      return this.tipText.replace(/\{limit\}/g, this.limit);
    }
  },
  methods: {
    handleRemove(file, fileList) {
      this.fileList = fileList;
      this.$emit("fileChange", fileList);
    },
    handleBefore() {},
    handleSuccess(response, file, fileList) {
      if (response && response.data && response.data.path) {
        file.httpUrl = response.data.path;
      }
      this.$emit("handleImgList", fileList);
      this.$emit("uploadSuccess", response);
    },
    handleFilePreview(file) {
      if (this.ifPreview) {
        this.dialogImageUrl = file.url;
        this.dialogVisible = true;
      }
      if (this.ifDownLoad && file.fileUrl) {
        this.$emit("downloadFile", file);
      }
    },
    handleChange(file, fileList) {
      if (this.validType === "other") {
        if (
          !this.maxFileSizeMB ||
          file.size / 1024 / 1024 <= this.maxFileSizeMB
        ) {
          this.fileList = fileList.slice(-this.limit);
          this.$emit("fileChange", this.fileList);
        } else {
          this.$message &&
            this.$message.error(
              `单文件上传大小不能超过${this.maxFileSizeMB}M！`
            );
          fileList.pop();
        }
      } else {
        const temp = file.name.substring(file.name.lastIndexOf(".") + 1);
        const rawType = file.raw ? file.raw.type : "";
        if (
          rawType === this.validType ||
          this.validType.indexOf(rawType) > -1 ||
          this.validType.indexOf(temp) > -1
        ) {
          this.fileList = fileList.slice(-this.limit);
          this.$emit("fileChange", this.fileList);
          return true;
        } else {
          this.$message && this.$message.error("请上传正确的格式");
          fileList.pop();
          return false;
        }
      }
    },
    clearFile() {
      if (this.fileList.length > 0) {
        this.$refs.upload.clearFiles();
      }
      this.fileList = [];
    }
  }
};
</script>

<template>
  <div
    :class="{
      'czx-upload--hide-trigger': hideTriggerWhenHasFile && fileList.length > 0
    }"
  >
    <el-upload
      :disabled="uploadDisabled"
      :action="upUrl"
      :auto-upload="false"
      ref="upload"
      :list-type="listTy"
      :data="upExtraData"
      :headers="upHeader"
      :file-list="fileList"
      :before-upload="handleBefore"
      :on-remove="handleRemove"
      :on-preview="handleFilePreview"
      :on-success="handleSuccess"
      :on-change="handleChange"
      :multiple="limit > 1"
    >
      <template v-if="listTy === 'text'">
        <section style="display: flex; width: 100%;">
          <el-button size="small" type="primary">点击上传</el-button>
          <section slot="tip" class="el-upload__tip tip" v-if="uploadTip">
            <span style="text-indent: 0.5rem">{{ resolvedTipText }}</span>
          </section>
        </section>
      </template>
      <template v-if="listTy === 'picture-card'">
        <i class="el-icon-plus" slot="default" />
      </template>

      <el-dialog :visible.sync="dialogVisible" append-to-body>
        <img width="100%" :src="dialogImageUrl" alt="" />
      </el-dialog>
    </el-upload>
  </div>
</template>

<style scoped>
::v-deep .el-upload--text {
  width: 100%;
}

.czx-upload--hide-trigger ::v-deep .el-upload--text,
.czx-upload--hide-trigger ::v-deep .el-upload--picture-card {
  display: none;
}

.czx-upload--hide-trigger ::v-deep .el-upload-list__item {
  margin-top: 0 !important;
}

.czx-upload--hide-trigger ::v-deep .el-upload-list__item-name {
  margin-right: 10px;
}

.tip {
  width: 100%;
  color: red;
  display: flex;
  justify-content: space-between;
}
</style>
