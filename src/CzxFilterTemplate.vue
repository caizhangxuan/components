<template>
  <div class="filterTemplate">
    <el-card class="filterCard">
      <div slot="header" class="clearfix">
        <span>{{ title }}</span>
        <slot name="close">
          <img
            v-if="closeIcon"
            class="czx-filter-close"
            :src="closeIcon"
            @click="closeFilter"
          />
          <svg
            v-else
            class="czx-filter-close czx-filter-close-svg"
            viewBox="0 0 16 16"
            width="16"
            height="16"
            @click="closeFilter"
          >
            <circle cx="8" cy="8" r="7.5" fill="#146ccc" />
            <path
              d="M5.2 5.2 L10.8 10.8 M10.8 5.2 L5.2 10.8"
              stroke="#ffffff"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
        </slot>
      </div>
      <slot></slot>
      <div class="footerBtn">
        <el-button
          class="searchButton buttonCenter resetBtn"
          @click="resetFilter"
        >
          {{ resetText }}
        </el-button>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: "CzxFilterTemplate",
  props: {
    params: Object,
    title: {
      type: String,
      default: "筛选"
    },
    resetText: {
      type: String,
      default: "重置"
    },
    closeIcon: {
      type: String,
      default: ""
    }
  },
  methods: {
    closeFilter() {
      this.$emit("closeFilter");
    },
    resetFilter() {
      this.$emit("reset");
    }
  }
};
</script>

<style scoped lang="less">
.czx-filter-close {
  float: right;
  padding: 3px 0;
  cursor: pointer;
}
.czx-filter-close-svg {
  box-sizing: content-box;
}
.filterCard {
  position: relative;
  width: 296px;
  height: 168px;
  //background: #FCFCFC;
  background: transparent;
  box-shadow: 0px 6px 20px 0px rgba(0, 0, 0, 0.24);
  border-radius: 12px;
}
.searchButton {
  margin-right: 13px;
  width: 124px;
  color: #ffffff;
  font-weight: 500;
  line-height: 20px;
  opacity: 0.9;
  font-size: 14px;
  box-shadow: 0 2px 6px 0 rgba(0, 0, 0, 0.06);
  background-color: #146ccc;
}
.buttonCenter {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  height: 36px;
  border: 1px solid #e9edf0;
  border-radius: 12px;
}
.resetBtn {
  width: 100%;
  margin: 0 40px 13px;
}
.footerBtn {
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  bottom: 0;
  width: 100%;
  left: 0;
}
</style>
