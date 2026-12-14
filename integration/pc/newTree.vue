<script>
import { CzxNewTree } from "czx-vue2-ui";
import "czx-vue2-ui/dist/czx-ui.css";
import expandPng from "../../assets/icons/png/expand.png";
import unexpandPng from "../../assets/icons/png/unexpand.png";

export default {
  name: "newTree",
  extends: CzxNewTree,
  props: {
    filterField: {
      type: String,
      default: "codeVal"
    },
    titleIcon: {
      type: String,
      default: "/static/img/cmdb/menuIcon.png"
    },
    folderIcon: {
      type: String,
      default: "/static/img/cmdb/files.png"
    },
    expandIcon: {
      type: String,
      default: expandPng
    },
    collapseIcon: {
      type: String,
      default: unexpandPng
    },
    nodeIcon: {
      type: String,
      default: "/static/img/cmdb/cmdbDataBase.png"
    }
  }
};
</script>
