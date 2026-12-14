<template>
  <el-tooltip
    :disabled="tagDisabled"
    placement="top"
    effect="dark"
    :open-delay="300"
  >
    <div slot="content" style="max-width: 400px">{{ czxValueName }}</div>
    <el-select
      ref="czx1"
      :class="mainClass"
      v-model="czxValue"
      :placeholder="placeholder"
      :disabled="_disabled"
      :clearable="clearable"
      :multiple="true"
      allow-create
      default-first-option
      filterable
      :multiple-limit="multipleLimit"
      :filter-method="filterMethods"
      @change="tagBlur"
      style="width: 100%"
    >
      <el-option
        v-for="item in filterOptions"
        :key="item[valueKey ? valueKey : 'dataKey']"
        :label="item[labelKey ? labelKey : 'dataName']"
        :value="item[valueKey ? valueKey : 'dataKey']"
      />
    </el-select>
  </el-tooltip>
</template>

<script>
export default {
  name: "CZXTagSelect",
  props: [
    "disabled",
    "placeholder",
    "value",
    "urlTip",
    "labelKey",
    "valueKey",
    "multipleLimit",
    "interfaceUrl",
    "clearable",
    "hierarchy",
    "parameter",
    "parameterCopy",
    "properties",
    "options",
    "vModel"
  ],
  data() {
    return {
      czxValue: [],
      filterOptions: [],
      allOptions: [],
      maxLength: 500,
      otherNode: [],
      eventType: ""
    };
  },
  inject: {
    elForm: {
      default: () => ({})
    }
  },
  computed: {
    _disabled() {
      return (this.elForm && this.elForm.disabled) || this.disabled;
    },
    mainClass() {
      if (!this.vModel) {
        return "czxTagSelect";
      }
      if (this.vModel !== "$event_tags$") {
        return this.vModel;
      }
      return "eventTags";
    },
    tagDisabled() {
      return !(this.czxValue && this.czxValue.length > 0);
    },
    czxValueName() {
      if (this.czxValue && this.czxValue.length > 0) {
        const temp = this.czxValue.map(item => {
          const current = this.allOptions.find(
            e => e[this.valueKey ? this.valueKey : "dataKey"] == item
          );
          if (current) {
            return current[this.labelKey ? this.labelKey : "dataName"];
          }
          return item;
        });
        return temp.join("、");
      }
      return "";
    }
  },
  methods: {
    filterMethods(para) {
      let temp = this.allOptions;
      if (para) {
        temp = temp.filter(
          e => e[this.labelKey ? this.labelKey : "dataName"].indexOf(para) > -1
        );
      }
      this.filterOptions = temp.slice(0, this.maxLength);
    },
    tagBlur() {
      this.$nextTick(() => {
        this.$emit("change");
      });
    }
  },
  watch: {
    czxValue: {
      handler(n) {
        this.$emit("input", n);

        try {
          if (this.$parent && typeof this.$parent.validate === "function") {
            this.$parent.validate("change");
          }
        } catch (e) {}

        this.$nextTick(() => {
          setTimeout(() => {
            const rootEl =
              (this.$refs.czx1 && this.$refs.czx1.$el) ||
              document.querySelector(`.${this.mainClass}`);
            if (!rootEl) return;
            const container = rootEl.querySelector(".el-select__tags");
            if (!container) return;
            const spanContainer = container.querySelector("span");
            if (!spanContainer) return;

            let totalLength = 0;
            const temp = rootEl.querySelectorAll(".el-tag--info");
            let hideNumber = 0;
            const tempExclude = [];

            Array.prototype.forEach.call(temp, item => {
              item.style.display = "flex";
              if (item.className.indexOf("hideNumNode") === -1) {
                tempExclude.push(item);
              }
            });
            tempExclude.forEach(item => {
              if (totalLength + item.offsetWidth + 4 < container.clientWidth) {
                totalLength += item.offsetWidth + 4;
              } else {
                item.style.display = "none";
                hideNumber++;
              }
            });

            const oldMore = spanContainer.querySelector(".hideNumNode");
            if (oldMore) {
              spanContainer.removeChild(oldMore);
            }
            if (!spanContainer.querySelector(".czxTextMore")) {
              const more = document.createElement("span");
              more.className =
                "el-tag el-tag--info el-tag--small el-tag--light hideNumNode";
              more.innerHTML = `<span class="el-select__tags-text czxTextMore">+${hideNumber}</span>`;
              more.style.display = "none";
              spanContainer.appendChild(more);
            }
            const hideNumNode = rootEl.querySelector(".czxTextMore");
            const hideNum = rootEl.querySelector(".hideNumNode");
            if (hideNumber > 0) {
              if (hideNumNode) hideNumNode.innerText = "+" + hideNumber;
              if (hideNum) hideNum.style.display = "flex";
            } else if (hideNum) {
              hideNum.style.display = "none";
            }
          }, 20);
        });
      }
    },
    value: {
      handler(n, o) {
        if (Array.isArray(n)) {
          if (!(n && o && n.length === o.length)) {
            this.czxValue = n;
          }
        } else {
          try {
            this.czxValue = JSON.parse(n);
          } catch (e) {
            this.$emit("input", []);
          }
        }
      }
    },
    options: {
      handler(n) {
        const list = Array.isArray(n) ? n : [];
        this.$set(this, "allOptions", list);
        this.filterOptions = list.slice(0, this.maxLength);
      },
      deep: true
    }
  }
};
</script>

<style scoped>
.el-select ::v-deep .el-tag {
  max-width: calc(100% - 65px);
  margin-left: 4px;
}
::v-deep .el-select__tags {
  flex-wrap: nowrap;
  max-width: calc(100% - 30px) !important;
}
</style>
