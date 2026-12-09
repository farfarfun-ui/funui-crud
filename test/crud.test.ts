import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import {
  ButtonOperation,
  getColourTypeByIndex,
  getPickerShortcuts,
  isUrl,
  uniqueArrayObj
} from "../src";

describe("@farfarfun-ui/crud", () => {
  it("exports utility helpers accurately", () => {
    expect(isUrl("https://example.com/a?b=1")).toBe(true);
    expect(isUrl("not a url")).toBe(false);
    expect(getPickerShortcuts()).toHaveLength(8);
    expect(getColourTypeByIndex(1)).toBe("danger");
    expect(getColourTypeByIndex(4)).toBe("success");
    expect(getColourTypeByIndex(99)).toBe("info");

    const merged = uniqueArrayObj(
      [
        { code: "edit", text: "Edit" },
        { code: "edit", text: "Modify", update: true },
        { code: "del", text: "Delete" }
      ],
      "code"
    );
    expect(merged).toHaveLength(2);
    expect(merged.find(i => i.code === "edit")?.text).toBe("Modify");
  });

  it("renders ButtonOperation with showNumber folding and click callback", async () => {
    const onClick = vi.fn();
    const wrapper = mount(ButtonOperation, {
      props: {
        row: { id: 1 },
        showNumber: 2,
        buttons: [
          { code: "a", text: "A", show: 1, onClick },
          { code: "b", text: "B", show: 2 },
          { code: "c", text: "C", show: 3 }
        ]
      }
    });
    const btns = wrapper.findAll("button");
    expect(btns.length).toBeGreaterThanOrEqual(3); // A, B, More
    await btns[0].trigger("click");
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick.mock.calls[0][0].row).toEqual({ id: 1 });
    wrapper.unmount();
  });
});
