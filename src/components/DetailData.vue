<script lang="ts" setup>
import { ElTabPane, ElTabs } from "element-plus";
import {
  type FieldValues,
  type PlusColumn,
  PlusDescriptions,
  type PlusForm
} from "plus-pro-components";
import { deviceDetection } from "@farfarfun-ui/utils";
import { computed, ref } from "vue";

defineOptions({ name: "DetailData" });

export interface DetailFormProps {
  formInline?: FieldValues;
  formProps?: object;
  tabsProps?: object;
  columns?: PlusColumn[];
}

const props = withDefaults(defineProps<DetailFormProps>(), {
  formInline: () => ({}),
  formProps: () => ({}),
  tabsProps: () => ({}),
  columns: () => []
});

const formRef = ref<any>();
const activeName = ref(0);
const newFormInline = ref<FieldValues>(props.formInline);
const column = computed(() => (deviceDetection() ? 1 : 2));
const formRefs = ref<Record<number, InstanceType<typeof PlusForm>>>({});

const isTabs = computed(() => {
  return (
    props.columns.length > 0 &&
    (props.columns[0] as any)._column?.tabs_index !== undefined
  );
});

const tabsColumns = computed(() => {
  const _tabsColumns: Record<number, PlusColumn[]> = {};
  const _tabsLabels: Record<number, string> = {};
  props.columns.forEach((col: any) => {
    const index = col._column.tabs_index;
    _tabsLabels[index] = col._column.tabs_label;
    if (_tabsColumns[index]) {
      _tabsColumns[index].push(col);
    } else {
      _tabsColumns[index] = [col];
    }
  });
  const result = [];
  for (let i = 0; i < Object.keys(_tabsLabels).length; i++) {
    result.push({
      label: _tabsLabels[i],
      index: i,
      columns: _tabsColumns[i]
    });
  }
  return result;
});

const setFormRef = (el: any, index: number) => {
  if (el) {
    formRefs.value[index] = el;
  }
};

const setActiveName = (index: number) => {
  activeName.value = index;
};

function getRef() {
  if (isTabs.value) {
    const instance = formRefs.value[activeName.value]?.formInstance;
    if (instance) {
      (instance as any)._allInstances = Object.keys(formRefs.value)
        .map(Number)
        .sort((a, b) => a - b)
        .map(key => formRefs.value[key]?.formInstance);
    }
    return instance;
  }
  return formRef.value?.formInstance;
}

defineExpose({ getRef, setActiveName });
</script>

<template>
  <div>
    <ElTabs v-if="isTabs" v-model="activeName" v-bind="tabsProps">
      <ElTabPane
        v-for="tabs in tabsColumns"
        :key="tabs.index"
        :label="tabs.label"
        :name="tabs.index"
      >
        <PlusDescriptions
          :ref="el => setFormRef(el, tabs.index)"
          :column="column"
          :columns="tabs.columns"
          :data="newFormInline"
          v-bind="formProps"
        />
      </ElTabPane>
    </ElTabs>
    <PlusDescriptions
      v-else
      ref="formRef"
      :column="column"
      :columns="columns"
      :data="newFormInline"
      v-bind="formProps"
    />
  </div>
</template>
