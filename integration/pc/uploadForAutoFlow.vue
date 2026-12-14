<script>
import { CzxUpload } from "czx-vue2-ui";
import "czx-vue2-ui/dist/czx-ui.css";

export default {
  name: "uploadForAutoFlow",
  extends: CzxUpload,
  props: {
    maxFileSizeMB: {
      type: Number,
      default: 1
    },
    hideTriggerWhenHasFile: {
      type: Boolean,
      default: true
    },
    tipText: {
      type: String,
      default: "ps:单命令脚本最多上传{limit}个文本文件"
    }
  }
};
</script>
