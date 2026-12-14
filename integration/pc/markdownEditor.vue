<script>
import { CzxMarkdownEditor } from "czx-vue2-ui";
import "czx-vue2-ui/dist/czx-ui.css";
import "vditor/dist/index.css";
import { getToken } from "@/utils/auth";

export default {
  name: "markdownEditor",
  extends: CzxMarkdownEditor,
  props: {
    cdn: {
      type: String,
      default: () => (window.g && window.g.vditorCDN) || ""
    },
    maxFileSize: {
      type: Number,
      default: () => (window.g && window.g.fileSize ? window.g.fileSize : 10)
    },
    uploadUrl: {
      type: String,
      default: () =>
        (window.g && window.g.baseUrl ? window.g.baseUrl : "") +
        "/itsmApp/api/file/uploadFiles"
    },
    linkToImgUrl: {
      type: String,
      default: () =>
        (window.g && window.g.baseUrl ? window.g.baseUrl : "") +
        "/itsmApp/api/file/uploadFiles"
    },
    getUploadHeaders: {
      type: Function,
      default: () => ({
        token: getToken()
      })
    },
    onAfter: {
      type: Function,
      default: function() {
        if (sessionStorage.getItem("nowChat")) {
          sessionStorage.removeItem("nowChat");
        }
      }
    },
    formatUploadResponse: {
      type: Function,
      default: function(files, responseText) {
        const data = JSON.parse(responseText);
        if (data.code === "0000") {
          const filName = data.data.fileName;
          const succ = {};
          succ[filName] =
            (window.g && window.g.baseUrl ? window.g.baseUrl : "") +
            "/itsmApp" +
            data.data.downloadPath;
          return JSON.stringify({
            data: {
              errFiles: [],
              succMap: succ
            }
          });
        } else {
          this.$message && this.$message.error("图片上传失败");
        }
      }
    }
  }
};
</script>
