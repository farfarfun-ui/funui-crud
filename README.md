# @farfarfun-ui/crud

基于 Vue 3 + Element Plus + PlusProComponents 的通用 CRUD UI 原语与辅助工具库，提供操作列按钮组、多页签表单/详情容器以及常用列表页 Hooks 和工具函数，完全独立于具体后端接口协议。

## 安装

```bash
pnpm add @farfarfun-ui/crud element-plus plus-pro-components
```

## 核心功能

- **`ButtonOperation`**：表格操作列 / 工具栏动态按钮组，支持按 `code` 去重合并、按 `show` 数值自动排序、超过 `showNumber` 自动折叠进「更多」下拉菜单、内置 `ElPopconfirm` 二次确认、`ElTooltip` 悬浮提示以及每个按钮独立的异步 `loading` 状态。
- **`AddOrEditForm`**：基于 `PlusForm` 的新增/编辑表单容器，支持通过列元数据 `_column.tabs_index` 自动切换单表单或多 Tab 分组表单，并暴露 `getRef()`（含 `_allInstances` 跨页签校验）与 `setActiveName(index)`。
- **`DetailData`**：基于 `PlusDescriptions` 的详情展示容器，自动根据终端适配单列/双列布局，同样支持多 Tab 分组。
- **`usePublicHooks`**：提供暗黑模式状态 `isDark` 以及高对比度的 `switchStyle` / `tagStyle` CSS 变量。
- **工具函数**：`uniqueArrayObj`、`getPickerShortcuts`、`getColourTypeByIndex`、`formatPublicLabels`、`isUrl`。

## 使用方法

### 1. 操作列按钮组 (`ButtonOperation`)

```vue
<script setup lang="ts">
import { ButtonOperation, type OperationButtonsRow } from "@farfarfun-ui/crud";

const row = { id: 1, name: "示例记录", status: true };

const buttons: OperationButtonsRow[] = [
  {
    code: "edit",
    text: "编辑",
    show: 1,
    props: { type: "primary", link: true },
    onClick: ({ row }) => console.log("edit", row)
  },
  {
    code: "delete",
    text: "删除",
    show: 2,
    confirm: { title: "确认删除该记录吗？" },
    props: { type: "danger", link: true },
    onClick: async ({ row, loading }) => {
      loading.value = true;
      try {
        // 调用删除接口
      } finally {
        loading.value = false;
      }
    }
  },
  {
    code: "detail",
    text: "详情",
    show: 3,
    tooltip: { content: "查看详情" },
    props: { type: "info", link: true }
  }
];
</script>

<template>
  <ButtonOperation :row="row" :buttons="buttons" :show-number="2" />
</template>
```

### 2. 表单与详情容器 (`AddOrEditForm` / `DetailData`)

```vue
<script setup lang="ts">
import { ref } from "vue";
import { AddOrEditForm, DetailData } from "@farfarfun-ui/crud";

const formRef = ref();
const formInline = ref({ name: "Alice", email: "alice@example.com" });
const columns = [
  { label: "姓名", prop: "name", valueType: "input" },
  { label: "邮箱", prop: "email", valueType: "input" }
];
</script>

<template>
  <AddOrEditForm ref="formRef" :form-inline="formInline" :columns="columns" />
  <DetailData :form-inline="formInline" :columns="columns" />
</template>
```

### 3. 辅助工具与 Hooks

```ts
import {
  getColourTypeByIndex,
  getPickerShortcuts,
  isUrl,
  uniqueArrayObj,
  usePublicHooks
} from "@farfarfun-ui/crud";

// Element Plus DatePicker 快捷范围（今天 / 昨天 / 本周 / 本月 / 本年等）
const shortcuts = getPickerShortcuts();

// 合并按钮或列配置（update: true 时增量覆盖同 key 项）
const merged = uniqueArrayObj(
  [
    { code: "edit", text: "编辑" },
    { code: "edit", text: "修改", update: true }
  ],
  "code"
);

// 开关与标签视觉增强样式
const { isDark, switchStyle, tagStyle } = usePublicHooks();
```

## 开发与校验

```bash
pnpm run build      # vite build + vue-tsc 类型声明
pnpm run typecheck  # vue-tsc --noEmit
pnpm run test       # vitest run -c test/vitest.config.ts
```

## License

MIT
