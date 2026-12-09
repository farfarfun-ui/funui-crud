import { withInstall } from "@farfarfun-ui/utils";
import buttonOperation from "./components/ButtonOperation/index.vue";
import addOrEditForm from "./components/AddOrEditForm.vue";
import detailData from "./components/DetailData.vue";

export const ButtonOperation = withInstall(buttonOperation);
export const AddOrEditForm = withInstall(addOrEditForm);
export const DetailData = withInstall(detailData);

export {
  isUrl,
  getPickerShortcuts,
  getColourTypeByIndex,
  formatPublicLabels,
  uniqueArrayObj
} from "./utils";

export { usePublicHooks } from "./hooks";

export type {
  ButtonRowProps,
  OperationButtonsRow,
  ButtonsCallBackParams,
  OperationProps,
  OperationEmits
} from "./components/ButtonOperation/types";
export type { AddOrEditFormProps } from "./components/AddOrEditForm.vue";
export type { DetailFormProps } from "./components/DetailData.vue";

export default ButtonOperation;
