<script>
import { CzxFilterTemplate } from "czx-vue2-ui";
import "czx-vue2-ui/dist/czx-ui.css";
import { EventBus } from "./bus";
import filterCloseIcon from "../../assets/icons/png/filterClose.png";

export default {
  name: "filterTemplate",
  extends: CzxFilterTemplate,
  props: {
    closeIcon: {
      type: String,
      default: filterCloseIcon
    }
  },
  methods: {
    closeFilter() {
      EventBus.$emit("closeFilter");
      CzxFilterTemplate.methods.closeFilter.call(this);
    }
  }
};
</script>
