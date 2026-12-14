<template>
  <div>
    <el-dialog
      :visible.sync="openWord"
      append-to-body
      :modal-append-to-body="false"
      :title="wordTitle"
      width="80%"
      top="5vh"
    >
      <div style="height: 700px; display: scroll" v-loading="wordLoading">
        <div id="wordView" v-html="vHtml"></div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import mammoth from "mammoth";

export default {
  name: "previewWord",
  data() {
    return {
      vHtml: "",
      openWord: false,
      wordLoading: false,
      wordTitle: "word预览"
    };
  },
  methods: {
    // word预览弹窗
    openWordFn(row) {
      this.wordLoading = true;
      this.openWord = true;
      this.wordTitle = row.name;
      this.readExcelFromRemoteFile(row.url);
    },
    // 在线查看word文件
    readExcelFromRemoteFile(url) {
      const that = this;
      const xhr = new XMLHttpRequest();
      xhr.open("get", url, true);
      xhr.responseType = "arraybuffer";
      xhr.onload = function() {
        if (xhr.status == 200) {
          mammoth
            .convertToHtml({ arrayBuffer: new Uint8Array(xhr.response) })
            .then(function(resultObject) {
              that.$nextTick(() => {
                that.vHtml = resultObject.value;
                that.wordLoading = false;
              });
            });
        }
      };
      xhr.send();
    }
  }
};
</script>
