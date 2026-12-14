<script>
import { CzxTree } from "czx-vue2-ui";
import "czx-vue2-ui/dist/czx-ui.css";

export default {
  extends: CzxTree,
  props: {
    screenTree: {
      type: Object,
      default: () => ({
        backgroundColor: "transparent",
        flex: 1,
        overflow: "auto"
      })
    },
    remoteFilter: {
      type: Boolean,
      default: true
    },
    emitNodeOnOperation: {
      type: Boolean,
      default: true
    },
    highlightSelectedNode: {
      type: Boolean,
      default: true
    },
    useOutlineIcons: {
      type: Boolean,
      default: true
    },
    lazyByEvent: {
      type: Boolean,
      default: true
    }
  }
};
</script>
