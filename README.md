# components
个人封装的组件

## CZX Vue 2 UI

适用于 Vue 2.6 和 Element UI 2.15 的分页和拖拽弹窗。

## 安装与使用

包发布到 npm 后，在使用方安装：

```bash
yarn add czx-vue2-ui
```

先在应用入口注册 Element UI 并引入它的主题样式，然后引入组件包的 CSS。

```vue
<template>
  <div>
    <mvs-page
      :total="120"
      :page.sync="page"
      :size.sync="size"
      :page-sizes="[10, 20, 50]"
      @change="loadList"
    />
    <el-button @click="visible = true">打开弹窗</el-button>
    <czx-dialog :visible.sync="visible" title="详情">
      弹窗内容
    </czx-dialog>
  </div>
</template>

<script>
import { MvsPage, CzxDialog } from 'czx-vue2-ui'
import 'czx-vue2-ui/dist/czx-ui.css'

export default {
  components: { MvsPage, CzxDialog },
  data() {
    return { page: 1, size: 10, visible: false }
  },
  methods: {
    loadList({ currentPage, pageSize }) {
      // 用 currentPage、pageSize 请求列表。
    }
  }
}
</script>
```

`MvsPage` 通过 `update:page` 和 `update:size` 支持 `.sync`。翻页或切换每页条数时，`change` 传出 `{ currentPage, pageSize }`。`pageOne()` 只同步回第 1 页。

`CzxDialog` 使用 `visible.sync` 控制开关。弹窗标题栏可拖动。

## 发布到 npm

把此目录作为 GitHub 仓库源码。发布前确认 `package.json` 中的包名属于你的 npm 账户，补上仓库信息，并按实际情况填写 LICENSE 的版权人。改名时也请更新文档和接入示例中的包名。

```bash
npm ci
npm pack
npm publish
```

`npm pack` 和 `npm publish` 会先构建组件。若采用公开的作用域包，发布时用 `npm publish --access public`。

## 接回现有 PC 项目

发布后，在 PC 项目里安装对应 npm 版本，再把 `integration/pc/` 里的两个文件放到 `src/components/CZX/` 的同名路径。保留旧路径后，原页面可以继续使用原有的导入和事件。

- `mvsPage.vue` 在原位置接入项目的页码设置、图片和 Vuex 页签分页状态。
- `Dialog.vue` 从 npm 包转导出弹窗组件，沿用 PC 项目的 Element UI 设置。
