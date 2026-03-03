import { Injectable } from "@project-selene/api";
import {
  BUT_DATA_KEYS,
  DEFAULTS,
  g_menu,
  GUI_ALIGN_X,
  GUI_ALIGN_Y,
  GuiElement,
  GuiUtils,
  TitleMenu,
} from "@project-selene/api/terra";

class CustomTitleButtons_1 extends Injectable(TitleMenu) {
  constructor() {
    super();

    this.customContainer = new GuiElement();
    this.customContainer.setAlign(GUI_ALIGN_X.LEFT, GUI_ALIGN_Y.TOP);
    this.customContainer.setPos(DEFAULTS.BUTTON_OFF_X, DEFAULTS.BUTTON_OFF_Y);
    this.addChild(this.customContainer);

    this.createButton("MODS");
  }

  prepare() {
    super.prepare();

    const button = this.buttons.get("MODS");
    button.setAlign(GUI_ALIGN_X.RIGHT, GUI_ALIGN_Y.TOP);
    this.layout.set(button, 99, 99);
    this.customContainer.addChild(button);
    this.activeButtons.push(button);

    GuiUtils.wrap(this.customContainer, true);
  }

  onLayoutClick(button) {
    super.onLayoutClick();

    const key = button.getData(BUT_DATA_KEYS.KEY);
    if (!key) return;

    if (key === "MODS") {
      g_menu.enterMods?.(true);
    }
  }
}

const CustomTitleButtons = [CustomTitleButtons_1];
export default CustomTitleButtons;
