import { computed } from "vue";
import { useDark } from "@farfarfun-ui/utils";

export const usePublicHooks = () => {
  const { isDark } = useDark();

  const switchStyle = computed(() => ({
    "--el-switch-on-color": "var(--el-color-success)",
    "--el-switch-off-color": "var(--el-border-color-darker)"
  }));

  const tagStyle = computed(() => {
    return (status: boolean) => {
      const tone = status ? "success" : "info";
      return {
        "--el-tag-text-color": status
          ? "var(--el-text-color-regular)"
          : "var(--el-text-color-secondary)",
        "--el-tag-bg-color": `var(--el-color-${tone}-light-9)`,
        "--el-tag-border-color": `var(--el-color-${tone}-light-7)`
      };
    };
  });

  return {
    /** 当前网页是否为 dark 模式 */
    isDark,
    /** 表现更鲜明的 el-switch 样式变量 */
    switchStyle,
    /** 表现更鲜明的 el-tag 样式变量 */
    tagStyle
  };
};
