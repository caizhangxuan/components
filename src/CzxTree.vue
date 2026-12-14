<script>
/**
 * created by CZX on 2020/08/19
 * 统一封装树组件（兼容原 Totree 与 Totree2 能力）
 */
export default {
  name: "toTrees",
  props: {
    ifAccordion: {
      type: Boolean,
      default: false
    },
    ifCheckBox: {
      type: Boolean,
      default: false
    },
    checkStrictly: {
      type: Boolean,
      default: false
    },
    ifLazy: {
      type: Boolean,
      default: false
    },
    treeData: {
      type: Array,
      default: () => []
    },
    treeProps: {
      type: Object,
      default: () => {
        return {
          label: "label",
          children: "children",
          isLeaf: "leaf" // 是否为叶子节点,仅在lazy模式下生效
        };
      }
    },
    lazyData: {
      type: Array,
      default: () => []
    },
    screenTree: {
      type: Object,
      default: () => {
        return {
          backgroundColor: "transparent",
          flex: 1
        };
      }
    },
    ifFilter: {
      type: Boolean,
      default: false
    },
    showCheckAll: {
      type: Boolean,
      default: false
    },
    ifOperation: {
      type: Boolean,
      default: false
    },
    draggable: {
      type: Boolean,
      default: false
    },
    checkOnClick: {
      type: Boolean,
      default: false
    },
    ifAddTree: {
      type: Boolean,
      default: false
    },
    ifOperationAdd: {
      type: Boolean,
      default: true
    },
    ifParentNode: {
      type: Boolean,
      default: false
    },
    defaultExpandAll: {
      type: Boolean,
      default: false
    },
    ifAddtionEdit: {
      type: Boolean,
      default: false
    },
    remoteFilter: {
      type: Boolean,
      default: false
    },
    emitNodeOnOperation: {
      type: Boolean,
      default: false
    },
    highlightSelectedNode: {
      type: Boolean,
      default: false
    },
    useOutlineIcons: {
      type: Boolean,
      default: false
    },
    lazyByEvent: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      filterText: "",
      count: 1,
      ifNodeAdd: false,
      ifNodeDel: false,
      ifNodeEdit: false,
      defaultExpanded: [],
      currentTree: 0,
      expanded: [],
      selectedNodeId: null,
      checked: false,
      checked1: false
    };
  },
  methods: {
    setChecked(id) {
      this.$refs.tree.setCurrentKey(id);
    },
    searchAllUsers() {
      this.$emit("searchAllUsers", this.checked);
    },
    loadNode(node, resolve) {
      if (this.lazyByEvent || this.$listeners.loadNodeClick) {
        this.$emit("loadNodeClick", { node, resolve });
        return;
      }
      if (node.level === 0) {
        return resolve([
          { name: "region1", id: 1 },
          { name: "region2", leaf: true, id: 2 }
        ]);
      }
      let hasChild;
      if (node.data.name === "region1" || node.data.name === "region2") {
        hasChild = true;
      } else {
        hasChild = Math.random() > 0.5;
      }

      setTimeout(() => {
        let data;
        if (hasChild) {
          data = [
            { name: "zone" + this.count++ },
            { name: "zone" + this.count++ }
          ];
        } else {
          data = [];
        }
        resolve(data);
      }, 500);
    },
    filterNode(value, data) {
      if (!value) return true;
      return data[this.treeProps.label].indexOf(value) !== -1;
    },
    handleCheckChange(data, checked, indeterminate) {},
    handleDragStart(node, ev) {
      console.log("drag start", node);
    },
    handleDragEnter(draggingNode, dropNode, ev) {
      console.log("tree drag enter: ", dropNode.label);
    },
    handleDragLeave(draggingNode, dropNode, ev) {
      console.log("tree drag leave: ", dropNode.label);
    },
    handleDragOver(draggingNode, dropNode, ev) {
      console.log("tree drag over: ", dropNode.label);
    },
    handleDragEnd(draggingNode, dropNode, dropType, ev) {
      console.log("tree drag end: ", dropNode && dropNode.label, dropType);
    },
    handleDrop(draggingNode, dropNode, dropType, ev) {
      console.log("tree drop: ", dropNode.label, dropType);
    },
    allowDrop(draggingNode, dropNode, type) {
      if (dropNode.data.label === "二级 3-1") {
        return type !== "inner";
      }
      return true;
    },
    allowDrag(draggingNode) {
      return true;
    },
    handleNodeClick(data, node) {
      this.selectedNodeId = node.id;
      if (!this.ifNodeAdd && !this.ifNodeDel && !this.ifNodeEdit) {
        this.$emit("treeNodeClick", data);
        const temp = [data.id];
        this.$refs.tree.setCheckedKeys(temp);
      }
    },
    filterSearch() {
      this.$emit("treeSearch", this.filterText);
    },
    handleFilterClear() {
      if (this.remoteFilter) {
        this.filterSearch();
      }
    },
    treeAdd() {
      this.$emit("treeAdd");
    },
    nodeAdd(val) {
      this.$emit("treeNodeAdd", this.emitNodeOnOperation ? val : val.data);
      this.ifNodeAdd = true;
    },
    nodeEdit(val) {
      if (this.emitNodeOnOperation || this.ifParentNode) {
        this.$emit("treeNodeEdit", val);
      } else {
        this.$emit("treeNodeEdit", val.data);
      }
      this.ifNodeEdit = true;
    },
    nodeAddtionEdit(e, val) {
      e.stopPropagation();
      this.$emit("treeAddtionEdit", val);
    },
    ResetNode() {
      this.ifNodeAdd = false;
      this.ifNodeDel = false;
      this.ifNodeEdit = false;
    },
    nodeDel(val) {
      this.$emit("treeNodeDel", val.data);
      this.ifNodeDel = true;
    },
    expandNode(obj, node, ele) {
      this.expanded.push(obj.id);
    },
    collapseNode(obj, node, ele) {
      this.expanded.splice(this.expanded.indexOf(obj.id), 1);
    },
    // 设置当前选中的脚本对应的标签
    setCurrentLabel(val) {
      this.$refs.tree.setCurrentKey(val[val.length - 1]);
      this.defaultExpanded = val;
      if (this.ifCheckBox) {
        this.$refs.tree.setCheckedKeys(val);
      }
    },
    clearCheck() {
      this.$refs.tree.setCheckedKeys([]);
    },
    // 获取选中的
    getChecked() {
      return new Promise(resolve => {
        const temp = this.$refs.tree.getCheckedKeys();
        resolve(temp);
      });
    },
    addLabel() {
      this.$emit("labelAdd");
    },
    resetLabel() {
      this.filterText = "";
      this.expanded = [];
      this.$refs.tree.setCheckedKeys([]);
      this.$emit("treeReset");
    },
    // 手动触发筛选事件
    filterBySelf(val) {
      this.$refs.tree.filter(val);
    },
    // 取消当前高亮
    clearCurrentLight() {
      this.defaultExpanded = this.expanded;
      this.$refs.tree.setCurrentKey(null);
      this.currentTree++;
    },
    // 默认选中第一个
    setselectedNodeId() {
      if (this.treeData.length > 0) {
        this.selectedNodeId = this.treeData[0].id;
      }
    }
  },
  watch: {
    filterText(val) {
      if (!this.remoteFilter) {
        this.$refs.tree.filter(val);
      }
    }
  }
};
</script>

<template>
  <section class="tree-container">
    <section
      style="display: flex; margin-bottom: 20px; align-items: center;"
    >
      <el-input
        placeholder="输入关键字进行筛选"
        v-model="filterText"
        clearable
        @keyup.native.enter="filterSearch"
        @clear="handleFilterClear"
        v-show="ifFilter"
        :style="showCheckAll ? 'margin-right: 5px;' : ''"
      />
      <el-checkbox
        v-model="checked"
        v-show="showCheckAll"
        @change="searchAllUsers"
        >查询所有用户</el-checkbox
      >
    </section>

    <section :style="screenTree" class="container">
      <el-tree
        :key="currentTree"
        :props="treeProps"
        :data="treeData"
        :default-expand-all="defaultExpandAll"
        :check-strictly="checkStrictly"
        node-key="id"
        empty-text="请先添加数据"
        :style="'flex:1;overflow:auto;background-color:' + screenTree.backgroundColor"
        :show-checkbox="ifCheckBox"
        :accordion="ifAccordion"
        :expand-on-click-node="false"
        :lazy="ifLazy"
        highlight-current
        :default-expanded-keys="defaultExpanded"
        :load="loadNode"
        :filter-node-method="filterNode"
        @check-change="handleCheckChange"
        @node-drag-start="handleDragStart"
        @node-drag-enter="handleDragEnter"
        @node-drag-leave="handleDragLeave"
        @node-drag-over="handleDragOver"
        @node-drag-end="handleDragEnd"
        @node-drop="handleDrop"
        @node-expand="expandNode"
        @node-collapse="collapseNode"
        @node-click="handleNodeClick"
        :draggable="draggable"
        :allow-drop="allowDrop"
        :allow-drag="allowDrag"
        ref="tree"
      >
        <span
          :class="highlightSelectedNode ? '' : 'custom-tree-node'"
          slot-scope="{ node, data }"
          :style="[
            {
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              overflow: 'hidden'
            },
            highlightSelectedNode
              ? {
                  zIndex: 0,
                  paddingLeft: '10px',
                  background: node.id === selectedNodeId ? '#ecf3fb' : ''
                }
              : {}
          ]"
        >
          <el-tooltip
            placement="top"
            :content="node.label"
            effect="light"
            :open-delay="800"
          >
            <span
              style="font-size:14px;color:#424242;overflow: hidden;text-overflow: ellipsis;"
              >{{ node.label }}</span
            >
          </el-tooltip>
          <span v-if="ifOperation" style="margin-right: 5px">
            <i
              class="el-icon-setting"
              @click.prevent="e => nodeAddtionEdit(e, node)"
              v-if="ifAddtionEdit"
            ></i>
            <i
              class="el-icon-circle-plus-outline"
              @click.prevent="nodeAdd(node)"
              v-if="ifOperationAdd"
            />
            <i
              :class="useOutlineIcons ? 'el-icon-edit-outline' : 'el-icon-edit'"
              @click.prevent="nodeEdit(node)"
            />
            <i
              :class="useOutlineIcons ? 'el-icon-delete' : 'el-icon-remove-outline'"
              @click.prevent="nodeDel(node)"
            />
          </span>
        </span>
      </el-tree>

      <section style="text-align: right" v-if="ifAddTree">
        <el-button
          icon="el-icon-refresh"
          class="labelAdd"
          size="medium"
          @click="resetLabel"
          >重置</el-button
        >
        <el-button
          type="primary"
          icon="el-icon-plus"
          class="labelAdd"
          size="medium"
          @click="addLabel"
          >添加</el-button
        >
      </section>
    </section>
  </section>
</template>

<style scoped>
.treeSpanContainer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}
.container {
  display: flex;
  flex-direction: column;
}
.labelAdd {
  padding: 10px 10px;
  margin: 20px 5px 5px 0;
}
.tree-container {
  display: flex;
  flex-direction: column;
}
</style>
