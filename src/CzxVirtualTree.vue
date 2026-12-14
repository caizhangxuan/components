<template>
  <vxe-list height="240" class="my-tree" :loading="loading6" :data="list6">
    <template v-slot="{ items }">
      <div
        class="my-tree-item"
        v-for="item in items"
        :key="item.id"
        :class="[
          `level-${item._LEVEL}`,
          { 'has-child': item._HAS_CHILDREN, 'is-expand': item._EXPAND }
        ]"
        :style="{ paddingLeft: `${item._LEVEL * 20}px` }"
      >
        <i
          class="tree-icon fa fa-chevron-right"
          @click="toggleTreeNode(item)"
        ></i>
        <span class="tree-label">{{ item.label }}</span>
      </div>
    </template>
  </vxe-list>
</template>

<script>
import XEUtils from "xe-utils";

export default {
  name: "CzxVirtualTree",
  data() {
    return {
      loading6: false,
      list6: [],
      mockList: []
    };
  },
  created() {
    this.loadTree6(10);
  },
  methods: {
    getList(size) {
      const mockList = this.mockList;
      if (size > mockList.length) {
        for (let index = mockList.length; index < size; index++) {
          mockList.push({
            id: index,
            label: `row_${index}`
          });
        }
      }
      return mockList.slice(0, size);
    },
    getTree(size) {
      const result = [];
      let idKey = 0;
      for (let index = 0; index < size; index++) {
        const item = {
          id: ++idKey,
          label: `节点 ${index}`
        };
        if (index) {
          if (index % 9 === 0) {
            const childList = [];
            for (let cIndex = 0; cIndex < 200; cIndex++) {
              childList.push({
                id: ++idKey,
                label: `子节点 ${index}-${cIndex}`,
                children: [
                  { label: `子节点 ${index}-${cIndex}-0` },
                  { label: `子节点 ${index}-${cIndex}-1` },
                  { label: `子节点 ${index}-${cIndex}-2` },
                  { label: `子节点 ${index}-${cIndex}-4` },
                  { label: `子节点 ${index}-${cIndex}-5` }
                ]
              });
            }
            item.children = childList;
          } else if (index % 6 === 0) {
            const childList = [];
            for (let cIndex = 0; cIndex < 100; cIndex++) {
              childList.push({
                id: ++idKey,
                label: `子节点 ${index}-${cIndex}`,
                children: [
                  { label: `子节点 ${index}-${cIndex}-0` },
                  { label: `子节点 ${index}-${cIndex}-1` },
                  { label: `子节点 ${index}-${cIndex}-2` },
                  { label: `子节点 ${index}-${cIndex}-3` }
                ]
              });
            }
            item.children = childList;
          } else if (index % 3 === 0) {
            const childList = [];
            for (let cIndex = 0; cIndex < 10; cIndex++) {
              childList.push({
                id: ++idKey,
                label: `子节点 ${index}-${cIndex}`,
                children: [
                  { label: `子节点 ${index}-${cIndex}-0` },
                  { label: `子节点 ${index}-${cIndex}-1` }
                ]
              });
            }
            item.children = childList;
          }
        }
        result.push(item);
      }
      return result;
    },
    loadTree6(size) {
      this.loading = true;
      setTimeout(() => {
        const trerData = this.getTree(size);
        XEUtils.eachTree(
          trerData,
          (item, index, items, paths, parent, nodes) => {
            item._LEVEL = nodes.length - 1;
            item._EXPAND = false;
            item._VISIBLE = !item._LEVEL;
            item._HAS_CHILDREN = item.children && item.children.length > 0;
            item._IS_LEAF = !item._HAS_CHILDREN;
          }
        );
        this.list6 = trerData;
        this.refreshTree();
        this.loading6 = false;
        const startTime = Date.now();
        this.$nextTick(() => {
          if (this.$XModal && this.$XModal.message) {
            this.$XModal.message({
              message: `渲染 ${this.fullList6.length} 行，用时 ${Date.now() - startTime}毫秒`,
              status: "info"
            });
          }
        });
      }, 200);
    },
    toggleTreeNode(row) {
      if (row._HAS_CHILDREN) {
        this.setTreeExpand(row, !row._EXPAND);
      }
    },
    setTreeExpand(row, isExpand) {
      const matchObj = XEUtils.findTree(this.list6, item => item === row);
      row._EXPAND = isExpand;
      if (matchObj) {
        XEUtils.eachTree(
          matchObj.item.children,
          (item, index, items, path, parent) => {
            item._VISIBLE = parent ? parent._EXPAND && parent._VISIBLE : isExpand;
          }
        );
      }
      this.refreshTree();
    },
    allTreeExpand(isExpand) {
      if (isExpand) {
        XEUtils.eachTree(this.list6, item => {
          item._EXPAND = item._HAS_CHILDREN;
          item._VISIBLE = true;
        });
      } else {
        XEUtils.eachTree(this.list6, item => {
          item._EXPAND = false;
          item._VISIBLE = !item._LEVEL;
        });
      }
      this.refreshTree();
    },
    refreshTree() {
      const treeList = XEUtils.toTreeArray(this.list6);
      this.fullList6 = treeList;
      this.list6 = treeList.filter(item => item._VISIBLE);
    }
  }
};
</script>

<style scoped>
.my-list {
  border: 1px solid #e8eaec;
}
.my-list .my-list-item {
  height: 28px;
  padding-left: 15px;
}
.my-ul-list {
  border: 1px solid #e8eaec;
}
.my-ul-list li {
  height: 40px;
}
.my-table-list {
  border: 1px solid #e8eaec;
}
.my-table-list table {
  width: 100%;
  text-align: center;
}
.my-table-list .my-tr {
  height: 32px;
}
.my-table-list .my-tr:hover {
  background-color: #f5f7fa;
}
.my-table-list td {
  border-right: 1px solid #e8eaec;
}
.my-tree {
  padding: 0 10px;
  border: 1px solid #e8eaec;
}
.my-tree .my-tree-item {
  height: 32px;
  line-height: 32px;
}
.my-tree .my-tree-item.has-child .tree-icon {
  visibility: visible;
  transition: all 0.3s;
}
.my-tree .my-tree-item.is-expand .tree-icon {
  transform: rotate(90deg);
}
.my-tree .tree-icon {
  cursor: pointer;
  width: 20px;
  line-height: 20px;
  text-align: center;
  visibility: hidden;
  user-select: none;
}
</style>
