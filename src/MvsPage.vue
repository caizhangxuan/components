<script>
/**
 * @props
 *  page     页码                   父组件在绑定时需使用 :page.sync="你自定义的变量"
 *  size     每页多少条数据           父组件在绑定时需使用 :size.sync="你自定义的变量"
 *  total    数据总量                使用常规的 :total="自定义变量"
 *
 * @events   在change事件中，只需要直接触发页面的查询操作，不再需要去手动的赋值page和size
 * change    发生变化时触发，父层用@change绑定需要触发的事件,在
 */

export default {
  name: "mvsPage",
  props: {
    total: {
      type: Number,
      default: 0
    },
    size: {
      type: Number,
      default: 10
    },
    page: {
      type: Number,
      default: 1
    },
    type: {
      type: String,
      default: "left"
    },
    pageSizes: {
      type: Array,
      default: () => [10, 20, 50, 100]
    },
    needhandelRefresh: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      CZXIcon: null,
      jumpPage: 1
    };
  },
  methods: {
    change(page, size) {
      this.$emit("update:page", page);
      this.$emit("change", { currentPage: page, pageSize: size });
    },
    changeSize(page, size) {
      this.$emit("update:page", 1);
      this.$emit("update:size", size);
      this.$emit("change", { currentPage: page, pageSize: size });
    },
    // 回到第一页：仅同步页码，不重复触发查询（调用方通常已自行请求第一页数据）
    pageOne() {
      if (this.page !== 1) {
        this.$emit("update:page", 1);
      }
    },
    preChange() {
      if (this.page !== 1) {
        this.$emit("update:page", this.page - 1);
        this.$emit("change", {
          currentPage: this.page - 1,
          pageSize: this.size
        });
      }
    },
    nextChange() {
      if (this.page !== Math.ceil(this.total / this.size) && this.total > 0) {
        this.$emit("update:page", this.page + 1);
        this.$emit("change", {
          currentPage: this.page + 1,
          pageSize: this.size
        });
      }
    },
    validInput(val) {
      if (!!val) {
        if (!parseInt(val)) {
          this.jumpPage = this.page;
        } else {
          let maxPage =
            this.total === 0 ? 1 : Math.ceil(this.total / this.size);
          this.jumpPage =
            parseInt(val) < 1
              ? this.page
              : parseInt(val) > maxPage
                ? maxPage
                : parseInt(val);
        }
      }
    },
    inputBlur(e) {
      if (!e.target.value) {
        this.jumpPage = this.page;
      }
    },
    pageJump() {
      if (this.jumpPage !== this.page) {
        this.$emit("update:page", this.jumpPage);
        this.$emit("change", {
          currentPage: this.jumpPage,
          pageSize: this.size
        });
      } else {
        this.$message.warning("您已经在该页面，无需跳转！");
      }
    }
  },
  computed: {
    totalNum() {
      if (this.total === 0) {
        return 1;
      } else {
        let temp = Math.ceil(this.total / this.size);
        if (temp < 5 || temp === 5) {
          return temp;
        } else {
          if (temp > 5 && this.page < 4) {
            return [1, 2, 3, 4, 5];
          } else if (temp > 5 && this.page > 3) {
            if (this.page + 1 === temp) {
              return [
                this.page - 3,
                this.page - 2,
                this.page - 1,
                this.page,
                temp
              ];
            } else if (this.page + 2 === temp) {
              return [
                this.page - 2,
                this.page - 1,
                this.page,
                this.page + 1,
                this.page + 2
              ];
            } else if (this.page === temp) {
              return [
                this.page - 4,
                this.page - 3,
                this.page - 2,
                this.page - 1,
                this.page
              ];
            } else {
              return [
                this.page - 2,
                this.page - 1,
                this.page,
                this.page + 1,
                this.page + 2
              ];
            }
          }
        }
      }
    },
    totalPage() {
      return Math.ceil(this.total / this.size);
    }
  }
};
</script>

<template>
  <section class="czxMvsContainer">
    <el-dropdown trigger="click"
      style="min-width: 40px;overflow:hidden;text-overflow: ellipsis;white-space: nowrap;">
      <span class="czx_size">显示{{ size }}个（<span
          style="white-space: nowrap">共{{ total }}条</span>）</span>

      <el-dropdown-menu slot="dropdown">
        <template v-for="(item, index) in pageSizes">
          <el-dropdown-item :key="index" @click.native="changeSize(1, item)"
            :style="{ color: size === item ? '#409eff' : '' }">{{ item }}个/页</el-dropdown-item>
        </template>
      </el-dropdown-menu>
    </el-dropdown>

    <section style="display: flex;align-items: center;flex:1;justify-content: flex-end">
      <!--上一页-->
      <section class="pre_container" @click="preChange"
        :style="page === 1 ? 'cursor:not-allowed' : 'cursor:pointer'">
        <el-image v-if="CZXIcon" :src="CZXIcon['prePage']" fit="container" class="icon_style"></el-image>
        <i v-else class="el-icon-arrow-left icon_style" aria-hidden="true"></i>
        <span>上一页</span>
      </section>
      <section class="total_page">
        <template v-for="res in totalNum">
          <span :class="res === page ? 'czxPage czxActive_page' : 'czxPage'"
            @click="change(res, size)">{{ res }}</span>
        </template>
      </section>
      <section class="next_Container" @click="nextChange" :style="
          page === Math.ceil(total / size) || total === 0
            ? 'cursor:not-allowed'
            : 'cursor:pointer'
        ">
        <span>下一页</span>
        <el-image v-if="CZXIcon" :src="CZXIcon['nextPage']" fit="container" class="icon_style"
          style="margin-left: 10px;"></el-image>
        <i v-else class="el-icon-arrow-right icon_style" style="margin-left: 10px;" aria-hidden="true"></i>
      </section>
      <section class="jump_input">
        <span style="white-space: nowrap">前往</span>
        <el-input v-model.number="jumpPage" class="page_input" size="mini" @input="validInput"
          @keyup.enter.native="pageJump" :max="Math.ceil(total / size)" @blur="inputBlur" />

        <span style="white-space: nowrap">共{{ totalPage }}页</span>
      </section>

      <section class="jump" @click="pageJump">
        <span>跳转</span>
      </section>
    </section>
  </section>
</template>

<style lang="less" scoped>
.czxMvsContainer {
  width: 100%;
  display: flex;
  align-items: center;
}
.jump {
  cursor: pointer;
  background-color: #146ccc;
  // width: 10%;
  width: 94px;
  min-width: 60px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 500;
  font-size: 14px;
  border-radius: 6px;
  box-shadow: 0 2px 6px 0 rgba(0, 0, 0, 0.06);
  border: 1px solid #e9edf0;
}
.jump_input {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #4f5d74;
  font-weight: 400;
  margin: 0 12px;
}
.next_Container {
  border: 1px solid #146ccc;
  display: flex;
  align-items: center;
  // width: 10%;
  width: 94px;
  height: 28px;
  min-width: 80px;
  justify-content: center;
  border-radius: 6px;
  font-weight: 400;
  font-size: 14px;
  color: #344563;
  cursor: pointer;
}
.pre_container {
  min-width: 80px;
  border: 1px solid #146ccc;
  display: flex;
  align-items: center;
  justify-content: center;
  // width: 10%;
  width: 94px;
  height: 28px;

  border-radius: 6px;
  font-weight: 400;
  font-size: 14px;
  color: #344563;
  cursor: pointer;
}
.total_page {
  background-color: rgba(20, 108, 204, 0.1);
  border-radius: 10px;
  border: 1px solid #146ccc;
  margin: 0 16px 0 16px;
  padding: 0 10px;
  height: 28px;
  display: flex;
  align-items: center;
}
.page_input {
  // max-width: 96px;
  // min-width: 60px;
  width: 64px;
  /*margin-right: 13px;*/
  /*margin-left:16px;*/
  margin: 0 5px;
  height: 28px;
  text-align: center;
}
.icon_style {
  width: 18px;
  height: 14px;
  margin-right: 10px;
}
.czxPage {
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 17px;
  margin: 0 5px;
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  color: #146ccc;
}
.czx_size {
  color: #5e6c84;
  font-weight: 400;
  font-size: 13px;
  cursor: pointer;
}
.czx_size:hover {
  color: #146ccc;
  text-decoration: underline;
}
::v-deep  .el-input__inner {
  text-align: center;
}
.czxActive_page {
  background-color: #146ccc;
  color: #fff;
}
</style>
