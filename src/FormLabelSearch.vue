<script>
/**
 * Created by CZX on 2020/08/26
 * @params
 *  searchParam         Array|Object   用来接受参数
 *  @events
 *  searchSubmit        在输入框触发Enter事件或点击查询时，向父组件触发searchSubmit事件
 */

const ipv4Reg = /^((25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(25[0-5]|2[0-4]\d|[01]?\d\d?)$/;

function isIPV4(ip) {
  return ipv4Reg.test(ip);
}

export default {
  name: "FormLabelSearch",
  props: {
    searchParam: {
      type: [Object, Array],
      default: () => ({})
    },
    ifNeedMore: {
      type: Boolean,
      default: false
    },
    sliceNumber: {
      type: Number,
      default: 3
    },
    ifSearch: {
      type: Boolean,
      default: false
    },
    ifReset: {
      type: Boolean,
      default: false
    },
    selectOption: {
      type: Object,
      default: () => ({})
    },
    ifSelectChange: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      formData: {},
      pickerOptions: {
        shortcuts: [
          {
            text: "最近一周",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit("pick", [start, end]);
            }
          },
          {
            text: "最近一个月",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit("pick", [start, end]);
            }
          },
          {
            text: "最近三个月",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
              picker.$emit("pick", [start, end]);
            }
          }
        ]
      },
      value: "",
      moreSearch: [],
      expand: false
    };
  },
  methods: {
    keyUpSubmit() {
      this.$refs.formData.validate(valid => {
        if (valid) {
          const temp = Object.assign({}, this.formData);
          this.$emit("searchSubmit", temp);
        }
      });
    },
    searchSubmit() {
      return new Promise(resolve => {
        this.$refs.formData.validate(valid => {
          if (valid) {
            const temp = Object.assign({}, this.formData);
            resolve(temp);
          }
        });
      });
    },
    initForm() {
      return new Promise(resolve => {
        this.$set(this, "formData", {});
        if (
          Object.prototype.toString.call(this.searchParam) === "[object Object]"
        ) {
          this.searchParam.labelList.forEach(item => {
            this.$set(
              this.formData,
              item.value,
              item.defaultValue ? item.defaultValue : ""
            );
          });
        }

        const temp = Object.assign({}, this.formData);
        resolve(temp);
      });
    },
    spaceValid(rule, value, callback) {
      if (value) {
        this.formData[rule.fullField] = value.replace(/(^\s*)|(\s*$)/g, "");
      }
      callback();
    },
    IPValid(rule, value, callback) {
      if (value) {
        this.formData[rule.fullField] = value.replace(/(^\s*)|(\s*$)/g, "");
        if (isIPV4(this.formData[rule.fullField])) {
          callback();
        } else {
          callback(new Error("请输入正确的IP地址"));
        }
      }
      callback();
    },
    blurReg(e) {
      if (e.target.value) {
        e.target.value = e.target.value.trim();
      }
    },
    needHighSearch() {
      if (this.searchParam) {
        if (
          Object.prototype.toString.call(this.searchParam) === "[object Object]"
        ) {
          this.moreSearch = this.ifNeedMore
            ? this.searchParam.labelList.slice(0, this.sliceNumber)
            : this.searchParam.labelList;
        } else {
          this.moreSearch = this.ifNeedMore
            ? this.searchParam.slice(0, this.sliceNumber)
            : this.searchParam;
        }
      }
    },
    expandMore() {
      if (
        Object.prototype.toString.call(this.searchParam) === "[object Object]"
      ) {
        this.$set(
          this,
          "moreSearch",
          this.expand
            ? this.searchParam.labelList.slice(0, this.sliceNumber)
            : this.searchParam.labelList
        );
      } else {
        this.$set(
          this,
          "moreSearch",
          this.expand
            ? this.searchParam.slice(0, this.sliceNumber)
            : this.searchParam
        );
      }
      this.expand = !this.expand;
    },
    oldSearch() {
      this.$refs.formData.validate(valid => {
        if (valid) {
          const temp = Object.assign({}, this.formData);
          this.$emit("searchSubmit", temp);
        }
      });
    },
    oldReset() {
      this.initForm().then(res => {
        this.$emit("reset", res);
      });
    },
    selectChange(val) {
      if (this.ifSelectChange) {
        this.$emit("selectChange", val);
      }
    }
  },
  mounted() {
    this.needHighSearch();
    this.$nextTick(() => {
      if (
        Object.prototype.toString.call(this.searchParam) === "[object Object]"
      ) {
        this.searchParam.labelList.forEach(item => {
          this.$set(
            this.formData,
            item.value,
            item.defaultValue ? item.defaultValue : ""
          );
        });
      }
    });
  }
};
</script>

<template>
  <el-form class="formContainer" ref="formData" :model="formData" id="formData">
    <template v-for="(item, index) in moreSearch">
      <el-form-item
        class="content"
        :key="index"
        :prop="item.value"
        :label="item.label"
        :rules="
          item.ifDatePicker || item.template || item.ifSelect
            ? []
            : item.ifIP
            ? [{ validator: IPValid, trigger: 'blur' }]
            : [{ validator: spaceValid, trigger: 'blur' }]
        "
      >
        <el-date-picker
          v-if="item.ifDatePicker"
          v-model="formData[item.value]"
          :type="item.type ? item.type : 'daterange'"
          unlink-panels
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :value-format="item.valueFormat ? item.valueFormat : 'yyyy-MM-dd'"
          size="small"
          :style="'width:' + (item.width ? item.width : 240) + 'px'"
          :picker-options="pickerOptions"
        />

        <el-select
          v-else-if="item.ifSelect"
          :style="'width:' + (item.width ? item.width : '180') + 'px'"
          v-model="formData[item.value]"
          :placeholder="item.placeholder"
          :multiple="item.multiple"
          collapse-tags
          size="small"
          :clearable="item.clearable === undefined ? true : item.clearable"
          @change="selectChange"
        >
          <el-option
            v-for="res in selectOption[item.value]"
            :key="res[item.props.key]"
            :label="res[item.props.label]"
            :value="res[item.props.value]"
          />
        </el-select>

        <el-input
          v-else
          :placeholder="
            item.placeholder ? item.placeholder : '请输入' + item.label
          "
          v-model="formData[item.value]"
          :style="'width:' + (item.width ? item.width : '180') + 'px'"
          size="small"
          clearable
          @blur="blurReg"
          @keyup.enter.native="keyUpSubmit"
        />
      </el-form-item>
    </template>
    <el-form-item v-if="ifNeedMore">
      <section style="display: flex;">
        <div class="add-new-btn back-blue" @click="oldSearch" v-show="ifSearch">
          查询
        </div>
        <div class="add-new-btn" @click="oldReset" v-show="ifReset">重置</div>
        <template
          v-if="
            Object.prototype.toString.call(this.searchParam) ===
            '[object Object]'
              ? searchParam.labelList.length > sliceNumber
              : searchParam.length > sliceNumber
          "
        >
          <el-button type="text" v-show="!expand" size="mini" @click="expandMore">
            <i class="el-icon-d-arrow-left" style="transform: rotate(-90deg)" />
            高级搜索
          </el-button>
          <el-button type="text" size="mini" @click="expandMore" v-show="expand">
            <i class="el-icon-d-arrow-left" style="transform: rotate(90deg)" />
            高级搜索
          </el-button>
        </template>
      </section>
    </el-form-item>
  </el-form>
</template>

<style scoped>
.formContainer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}
.content {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  margin-right: 10px;
}
::v-deep .el-form-item {
  margin-bottom: 10px;
}

.add-new-btn {
  width: 60px;
  height: 34px;
  box-shadow: 0 2px 6px 0 rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  border: 1px solid #e9edf0;
  color: #344563;
  line-height: 31px;
  text-align: center;
  background: white;
  cursor: pointer;
}
.add-new-btn.back-blue {
  background: #146ccc;
  color: white;
}
.add-new-btn.margin-right-15 {
  margin-right: 15px;
}
.add-new-btn + .add-new-btn {
  margin-left: 10px;
}
</style>
