<script>
const DEFAULT_TITLE_ICON =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none">' +
      '<rect x="2.5" y="3.5" width="15" height="13" rx="2.5" stroke="#344563" stroke-width="1.6"/>' +
      '<path d="M6.5 11.5V8.5M10 11.5V6.5M13.5 11.5V9.5" stroke="#344563" stroke-width="1.6" stroke-linecap="round"/>' +
      "</svg>"
  );

const DEFAULT_FOLDER_ICON =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none">' +
      '<rect x="1" y="1" width="18" height="18" rx="4" fill="#EFF2F5"/>' +
      '<path d="M4.5 6.5C4.5 5.95 4.95 5.5 5.5 5.5H8.3L9.5 7H14.5C15.05 7 15.5 7.45 15.5 8V13.5C15.5 14.05 15.05 14.5 14.5 14.5H5.5C4.95 14.5 4.5 14.05 4.5 13.5V6.5Z" fill="#5E6C84"/>' +
      "</svg>"
  );

const DEFAULT_EXPAND_ICON =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" fill="none">' +
      '<rect x="1" y="1" width="12" height="12" rx="2" stroke="#344563" stroke-width="1.2" fill="#FFFFFF"/>' +
      '<path d="M7 4V10M4 7H10" stroke="#344563" stroke-width="1.2" stroke-linecap="round"/>' +
      "</svg>"
  );

const DEFAULT_COLLAPSE_ICON =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" fill="none">' +
      '<rect x="1" y="1" width="12" height="12" rx="2" stroke="#146ccc" stroke-width="1.2" fill="#FFFFFF"/>' +
      '<path d="M4 7H10" stroke="#146ccc" stroke-width="1.2" stroke-linecap="round"/>' +
      "</svg>"
  );

const DEFAULT_NODE_ICON =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 16" fill="none">' +
      '<ellipse cx="6" cy="3.5" rx="4.5" ry="2" fill="#4B92FF"/>' +
      '<path d="M1.5 6.5C1.5 7.6 3.5 8.5 6 8.5C8.5 8.5 10.5 7.6 10.5 6.5V8.5C10.5 9.6 8.5 10.5 6 10.5C3.5 10.5 1.5 9.6 1.5 8.5V6.5Z" fill="#3B82F6"/>' +
      '<path d="M1.5 11C1.5 12.1 3.5 13 6 13C8.5 13 10.5 12.1 10.5 11V13C10.5 14.1 8.5 15 6 15C3.5 15 1.5 14.1 1.5 13V11Z" fill="#2563EB"/>' +
      "</svg>"
  );

export default {
  name: "CzxNewTree",
  props: {
    treeLoading: {
      type: Boolean,
      default: false
    },
    styleHeight: {
      type: String,
      default: "calc(100vh - 43px)"
    },
    treeData: {
      type: Array,
      default: () => []
    },
    treeDefaultExpand: {
      type: Array,
      default: () => []
    },
    defaultProps: {
      type: Object,
      default: () => ({
        children: "children",
        label: "label"
      })
    },
    nodeKey: {
      type: String,
      default: ""
    },
    ifSearch: {
      type: Boolean,
      default: true
    },
    treeLabel: {
      type: Boolean,
      default: true
    },
    lazyFilter: {
      type: Boolean,
      default: false
    },
    extraKey: {
      type: String,
      default: ""
    },
    label: {
      type: String,
      default: "配置项数据"
    },
    treeProps: {
      type: Object,
      default: () => ({})
    },
    filterField: {
      type: String,
      default: ""
    },
    filterMethod: {
      type: Function,
      default: null
    },
    searchPlaceholder: {
      type: String,
      default: "输入关键字，回车搜索看看"
    },
    titleIcon: {
      type: String,
      default: ""
    },
    folderIcon: {
      type: String,
      default: ""
    },
    expandIcon: {
      type: String,
      default: ""
    },
    collapseIcon: {
      type: String,
      default: ""
    },
    nodeIcon: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      cmdbFilterText: ""
    };
  },
  computed: {
    resolvedFilterField() {
      return (
        this.filterField ||
        (this.defaultProps && this.defaultProps.label) ||
        "label"
      );
    },
    treeCssVars() {
      return {
        "--czx-tree-title-icon": `url("${this.titleIcon || DEFAULT_TITLE_ICON}")`,
        "--czx-tree-folder-icon": `url("${this.folderIcon || DEFAULT_FOLDER_ICON}")`,
        "--czx-tree-expand-icon": `url("${this.expandIcon || DEFAULT_EXPAND_ICON}")`,
        "--czx-tree-collapse-icon": `url("${this.collapseIcon || DEFAULT_COLLAPSE_ICON}")`,
        "--czx-tree-node-icon": `url("${this.nodeIcon || DEFAULT_NODE_ICON}")`
      };
    }
  },
  methods: {
    filterNode(value, data, node) {
      if (typeof this.filterMethod === "function") {
        return this.filterMethod(value, data, node);
      }
      if (!value) return true;
      const rawVal = data ? data[this.resolvedFilterField] : "";
      if (rawVal === undefined || rawVal === null) return false;
      return (
        String(rawVal)
          .toLowerCase()
          .indexOf(String(value).toLowerCase()) !== -1
      );
    },
    handleNodeClick(data, node) {
      if (!data.disabled) {
        this.$emit("nodeClick", node);
      }
    },
    filterClick() {
      if (!this.lazyFilter) {
        this.$refs.cmdbTree.filter(this.cmdbFilterText);
      } else {
        this.$emit("filter", this.cmdbFilterText);
      }
    }
  }
};
</script>

<template>
  <div
    v-loading="treeLoading"
    class="left"
    :style="[{ height: styleHeight }, treeCssVars]"
  >
    <div class="cmdb-left-title" v-show="treeLabel">{{ label }}</div>
    <div class="cmdb-left-search-input" v-show="ifSearch">
      <el-input
        :placeholder="searchPlaceholder"
        prefix-icon="el-icon-search"
        v-model="cmdbFilterText"
        @keyup.enter.native="filterClick"
      />
    </div>

    <el-tree
      ref="cmdbTree"
      :data="treeData"
      :default-expanded-keys="treeDefaultExpand"
      :props="defaultProps"
      highlight-current
      :node-key="nodeKey"
      v-bind="{ ...treeProps }"
      :filter-node-method="filterNode"
      @node-click="handleNodeClick"
    >
      <template slot-scope="{ data }">
        <div
          style="position: relative; display: flex; align-items: center; width: 100%; justify-content: space-between;"
        >
          <template v-if="data.ciIcon">
            <div :class="data['disabled'] ? 'not-allow' : 'selectedDiv1'">
              <div class="selected-icons"></div>
              <span>
                {{ data[defaultProps["label"]] }}
                <span v-if="extraKey && !!data[extraKey]">
                  ({{ data[extraKey] }})
                </span>
              </span>
            </div>
          </template>
          <template v-else>
            <section
              :class="data['disabled'] ? 'blueLine not-allow' : 'blueLine'"
            >
              <template v-if="data.icon">
                <i
                  :class="data.iconClass"
                  :style="{ color: data.iconColor }"
                ></i>
              </template>
              <span style="color: #5e6c84;">
                {{ data[defaultProps["label"]] }}
                <span v-if="extraKey && !!data[extraKey]">
                  ({{ data[extraKey] }})
                </span>
              </span>
            </section>
          </template>
        </div>
      </template>
    </el-tree>
  </div>
</template>

<style scoped lang="less">
::v-deep .el-tree-node {
  will-change: transform;
}
::v-deep
  .el-tree--highlight-current
  .el-tree-node.is-current
  > .el-tree-node__content {
  min-height: 33px !important;
  border-radius: 5px;
  .selectedDiv1 {
    background: #e8ecf0;
    border-radius: 3px;
  }
  .blueLine {
    background: #e8ecf0;
    border-radius: 3px;
  }
}
::v-deep .not-allow {
  background: transparent !important;
  cursor: default !important;
  font-weight: 700 !important;
}
::v-deep .el-tree-node__content {
  background: #fff !important;
}

.cmdb-left-title {
  height: 38px;
  line-height: 38px;
  background-image: var(--czx-tree-title-icon);
  background-repeat: no-repeat;
  background-position: 14px 8px;
  background-size: 20px auto;
  padding-left: 41px;
  font-size: 14px;
  font-weight: 500;
  color: #344563;
  width: 100%;
  box-sizing: border-box;
  border-bottom: 1px solid #eff2f4;
}

.cmdb-left-search-input {
  width: 100%;
  padding: 8px 6px 8px 0;
  box-sizing: border-box;
  border-bottom: 1px solid #eff2f4;
}

::v-deep .cmdb-left-search-input {
  .el-input {
    input {
      background: #fbfdff !important;
      border-radius: 6px !important;
    }
  }
}

::v-deep .blueLine {
  font-size: 14px;
  font-weight: 400;
  line-height: 48px;
  height: 48px;
  width: calc(100% - 9px);
  padding-left: 8px;
  padding-right: 15px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  border-bottom: 1px solid #eff2f4;
}
::v-deep .folder {
  background-image: var(--czx-tree-folder-icon);
  background-repeat: no-repeat;
  background-position: 14px 15px;
  background-size: 20px auto;
  padding-left: 40px;
}

.left {
  width: 220px;
  min-width: 220px;
  max-width: 220px;
  overflow: auto;
  height: calc(100vh - 43px);
  border-right: 1px solid #edf2f5;
  padding-right: 0;
  background: #fefefe;
  box-shadow: 0 0 5px white inset;
  position: relative;
  z-index: 5;

  &::-webkit-scrollbar {
    width: 0;
  }

  .icon {
    width: 14px;
    margin-right: 10px;
  }

  > ::v-deep .el-tree > .el-tree-node {
    margin-bottom: 32px;
  }

  ::v-deep .el-tree-node__expand-icon {
    position: absolute;
    right: 2%;
    z-index: 999999;
  }

  // 禁止旋转
  ::v-deep .el-tree .el-tree-node__expand-icon.expanded {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }

  // 有子节点 且未展开
  ::v-deep .el-tree .el-icon-caret-right:before {
    background-image: var(--czx-tree-expand-icon);
    background-repeat: no-repeat;
    background-position: 0 0;
    content: "";
    display: block;
    width: 14px;
    height: 14px;
    font-size: 14px;
    background-size: 14px;
    margin-right: 8px;
  }

  // 有子节点 且已展开
  ::v-deep
    .el-tree
    .el-tree-node__expand-icon.expanded.el-icon-caret-right:before {
    background-image: var(--czx-tree-collapse-icon);
    background-repeat: no-repeat;
    background-position: 0 0;
    content: "";
    display: block;
    width: 14px;
    height: 14px;
    font-size: 14px;
    background-size: 14px;
    margin-right: 8px;
  }

  // 无子节点
  ::v-deep .el-tree .el-tree-node__expand-icon.is-leaf::before {
    background: none;
    content: "";
    display: block;
    width: 14px;
    height: 14px;
    font-size: 14px;
    background-size: 14px;
  }

  ::v-deep .el-tree-node__label {
    position: relative;
  }

  .selectedDiv1 {
    width: 100%;
    left: -18px;
    height: 33px;
    padding-left: 55px;
    position: relative;
    font-size: 14px;
    font-weight: 400;
    color: #5e6c84;
    line-height: 33px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    .selected-icons {
      width: 12px;
      height: 16px;
      background-image: var(--czx-tree-node-icon);
      background-repeat: no-repeat;
      background-position: top left;
      background-size: 12px auto;
      position: absolute;
      left: 38px;
      top: 10px;
    }
  }
}

::v-deep .el-tree-node__children {
  padding-left: 0 !important;
  margin-left: 9px;

  &[role="group"] {
    &:not(:empty) {
      &:last-child {
        border-bottom: 1px solid #eff2f4;
      }
    }
  }

  .el-tree-node__children {
    .el-tree-node__content {
      padding-left: 18px !important;
    }
    .el-tree-node__children {
      .el-tree-node__content {
        padding-left: 30px !important;
      }
      .el-tree-node__children {
        .el-tree-node__content {
          padding-left: 45px !important;
        }
      }
    }
  }
  .el-tree-node {
    margin-bottom: 0;
  }
}

::v-deep .el-tree-node__content {
  height: auto;
  background: #fefefe;
}
::v-deep .el-tree-node__label {
  color: #344563;
}
</style>
