<script lang="ts" setup>
import { ElTabPane, ElTabs } from "element-plus";
import { type FieldValues, type PlusColumn, PlusForm } from "plus-pro-components";
import { computed, ref } from "vue";

defineOptions({ name: "AddOrEditForm" });

export interface AddOrEditFormProps {
  formInline?: FieldValues;
  formProps?: object;
  tabsProps?: object;
  columns?: PlusColumn[];
}

const props = withDefaults(defineProps<AddOrEditFormProps>(), {
  formInline: () => ({}),
  formProps: () => ({}),
  tabsProps: () => ({}),
  columns: () => []
});

const formRef = ref<any>();
const newFormInline = ref<FieldValues>(props.formInline);
const activeName = ref(0);
const formRefs = ref<Record<number, InstanceType<typeof PlusForm>>>({});

const emit = defineEmits<{
  change: [values: any];
}>();

const isTabs = computed(() => {
  return (
    props.columns.length > 0 &&
    (props.columns[0] as any)._column?.tabs_index !== undefined
  );
});

const tabsColumns = computed(() => {
  const _tabsColumns: Record<number, PlusColumn[]> = {};
  const _tabsLabels: Record<number, string> = {};
  props.columns.forEach((column: any) => {
    const index = column._column.tabs_index;
    _tabsLabels[index] = column._column.tabs_label;
    if (_tabsColumns[index]) {
      _tabsColumns[index].push(column);
    } else {
      _tabsColumns[index] = [column];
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
        <PlusForm
          :ref="el => setFormRef(el, tabs.index)"
          v-model="newFormInline"
          :columns="tabs.columns"
          :has-footer="false"
          :row-props="{ gutter: 24 }"
          label-position="right"
          label-width="120px"
          v-bind="formProps"
          @change="
            (values, column) => {
              emit('change', { values, column });
            }
          "
        />
      </ElTabPane>
    </ElTabs>
    <PlusForm
      v-else
      ref="formRef"
      v-model="newFormInline"
      :columns="columns"
      :has-footer="false"
      :row-props="{ gutter: 24 }"
      label-position="right"
      label-width="120px"
      v-bind="formProps"
      @change="
        (values, column) => {
          emit('change', { values, column });
        }
      "
    />
  </div>
</template>
