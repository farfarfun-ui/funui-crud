<template>
  <template
    v-for="buttonRow in getSubButtons().preButtons"
    :key="buttonRow.code"
  >
    <component :is="() => render(row, buttonRow)" />
  </template>

  <ElDropdown v-if="getSubButtons().showMore">
    <ElButton
      :size="size"
      class="funui-button-op__more"
      link
      type="primary"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 1024 1024"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d="M176 416a112 112 0 1 0 0 224 112 112 0 0 0 0-224m336 0a112 112 0 1 0 0 224 112 112 0 0 0 0-224m336 0a112 112 0 1 0 0 224 112 112 0 0 0 0-224"
        />
      </svg>
    </ElButton>

    <template #dropdown>
      <ElDropdownMenu>
        <ElDropdownItem
          v-for="buttonRow in getSubButtons().nextButtons"
          :key="unref(buttonRow.code)"
        >
          <component :is="() => render(row, buttonRow)" />
        </ElDropdownItem>
      </ElDropdownMenu>
    </template>
  </ElDropdown>
</template>

<script lang="ts" setup>
import type { Component, ComputedRef, Ref, VNode } from "vue";
import { computed, h, ref, unref } from "vue";
import {
  ElButton,
  ElDropdown,
  ElDropdownItem,
  ElDropdownMenu,
  ElPopconfirm,
  ElTooltip
} from "element-plus";
import { isFunction } from "@farfarfun-ui/utils";
import { uniqueArrayObj } from "../../utils";
import type {
  OperationButtonsRow,
  OperationEmits,
  OperationProps
} from "./types";

const emit = defineEmits<OperationEmits>();

defineOptions({
  name: "ButtonOperation"
});

const props = withDefaults(defineProps<OperationProps>(), {
  size: "default",
  row: () => ({}),
  buttons: () => [],
  showNumber: 3
});

const uniqueButtons = computed(() =>
  uniqueArrayObj(props.buttons as OperationButtonsRow[], "code")
);

const getSubButtons = () => {
  const data = uniqueButtons.value
    .filter((item: OperationButtonsRow) => {
      if (typeof item.show === "function") {
        const fn = item.show as (
          _row: Record<string, any>,
          _button: OperationButtonsRow
        ) =>
          | number
          | boolean
          | Ref<number | boolean>
          | ComputedRef<number | boolean>;
        item.index = Number(unref(fn(props.row, item)));
        return Boolean(item.index) === true;
      }
      item.index = Number(unref(item.show));
      return Boolean(item.index) === true;
    })
    .sort((a, b) => (a.index ?? 0) - (b.index ?? 0));

  const preButtons = data.slice(0, props.showNumber);
  const nextButtons = data.slice(props.showNumber);
  const showMore = data.length > props.showNumber;
  return { showMore, preButtons, nextButtons };
};

const renderString = (
  str: OperationButtonsRow["text"],
  row: Record<string, any>,
  buttonRow: OperationButtonsRow
) => {
  if (typeof str === "function") {
    const fn = str as (
      _row: Record<string, any>,
      _button: OperationButtonsRow
    ) => string | Ref<string> | ComputedRef<string>;
    return unref(fn(row, buttonRow));
  }
  return unref(str);
};

const buttonLoadings = ref<Record<string | number, boolean>>({});

class Loading {
  private readonly code: string | number;
  private readonly loadings: Record<string | number, boolean>;

  constructor(code: string | number, loadings: Record<string | number, boolean>) {
    this.code = code;
    this.loadings = loadings;
  }

  get value(): boolean {
    return this.loadings[this.code];
  }

  set value(loading: boolean) {
    this.loadings[this.code] = loading;
  }
}

const handleClickAction = (
  row: Record<string, any>,
  buttonRow: OperationButtonsRow,
  e: MouseEvent
) => {
  const callbackParams = {
    e,
    row,
    buttonRow,
    loading: new Loading(buttonRow.code, buttonLoadings.value)
  };
  if (buttonRow.onClick && isFunction(buttonRow.onClick)) {
    buttonRow.onClick(callbackParams);
  }
  emit("clickAction", callbackParams);
};

const render = (
  row: Record<string, any>,
  buttonRow: OperationButtonsRow
): VNode => {
  const buttonRowProps = isFunction(buttonRow.props)
    ? buttonRow.props(row, buttonRow)
    : unref(buttonRow.props);

  const buttonComponent = h(
    ElButton,
    {
      size: props.size,
      loading: buttonLoadings.value[buttonRow.code],
      ...buttonRowProps,
      onClick: buttonRow.confirm?.title
        ? undefined
        : (event: MouseEvent) => handleClickAction(row, buttonRow, event)
    },
    buttonRow?.text
      ? () => renderString(buttonRow.text, row, buttonRow)
      : undefined
  );

  if (buttonRow.confirm?.title) {
    return h(
      ElPopconfirm as Component,
      {
        title: renderString(buttonRow.confirm.title, row, buttonRow),
        onConfirm: (event: MouseEvent) =>
          handleClickAction(row, buttonRow, event),
        ...buttonRow.confirm.props
      },
      { reference: () => buttonComponent }
    );
  }
  if (buttonRow.tooltip?.content) {
    return h(
      ElTooltip,
      {
        placement: "top",
        content: renderString(buttonRow.tooltip.content, row, buttonRow),
        ...buttonRow.tooltip.props
      },
      () => buttonComponent
    );
  }
  return buttonComponent;
};
</script>
