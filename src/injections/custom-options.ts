import { Injectable, terra } from "@project-selene/api";
import {
  BUT_DATA_KEYS,
  BUTTON_TYPES,
  Color,
  ColorGui,
  DEFAULTS,
  Fetch,
  g_menu,
  g_menuSFX,
  g_options,
  GUI_ALIGN_X,
  GUI_ALIGN_Y,
  GuiElement,
  GuiScreenCoords,
  GuiUtils,
  MENU_DEFAULTS,
  NP_CUT_DIR,
  OPTION_BINDING_ROW_DEFAULTS,
  OPTION_ROW_DEFAULTS,
  OptionCheckboxGui,
  OptionFocusGrid,
  OptionRow,
  OptionsMenu,
  OptionsTabList,
  SHORTCUT_BUTTON,
  TabList,
  TextButton,
  TITLE_BUTTONS,
  TitleMenu,
} from "@project-selene/api/terra";

class UIDebugger extends Injectable(GuiElement) {
  constructor() {
    super();
    this.hook.screenCoords = new GuiScreenCoords(0, 0, 0, 0, 0, true);
  }

  render(renderer) {
    const res = super.render(renderer);
    // return res;

    const color = Color.fromString("#ff0000");
    renderer.addColor(0, 0, this.hook.size.x, 1, color);
    renderer.addColor(0, this.hook.size.y, this.hook.size.x, 1, color);
    renderer.addColor(0, 0, 1, this.hook.size.y, color);
    renderer.addColor(this.hook.size.x, 0, 1, this.hook.size.y, color);

    return res;
  }
}

// class OptionTabs extends TabList {
//   constructor() {
//     super({
//       pageSize: OPTION_BINDING_ROW_DEFAULTS.HEIGHT,
//       interact: g_menu.interact,
//       forceSameActiveWidth: true,
//     });

//     this.rows = [];

//     this.addTab("MODLOADER", {
//       label: "Modloader",
//       icon: "option-cat-GENERAL",
//     });
//     this.addTab("MODS", {
//       label: "Mods",
//       icon: "option-cat-GENERAL",
//     });
//   }

//   onCreateListEntries(group, list, layout, tab) {
//     console.log(group, list, layout, tab);
//     const keys = g_options
//       .getOptionKeys()
//       .filter((k) => k.startsWith("modloader-"));
//     let y = 0;

//     for (let i = 0, len = keys.length; i < len; i++) {
//       const key = keys[i];
//       if (!key) continue;

//       const row = new OptionRow(key, y);
//       list.push(row, true);
//       // layout.setRow(row, y);
//       y++;
//     }
//   }

//   fireListSelect(gui) {
//     const row = this.getOptionRow(gui.hook);
//     if (!row) return;
//     super.fireListSelect(row);
//   }

//   buildFocusGrid() {
//     return new OptionFocusGrid();
//   }

//   getOptionRow(hook) {
//     if (!hook) return null;
//     if (hook.gui instanceof OptionRow) return hook.gui;
//     return this.getOptionRow(hook.parentHook);
//   }

//   // invalidateAll(saveLayoutIndex = true) {
//   //   super.invalidateAll(saveLayoutIndex);
//   //   this.rows.length = 0;
//   // }
//   // clearTabs() {
//   //   super.clearTabs();
//   //   this.rows.length = 0;
//   // }
// }

class OptionTabs extends OptionsTabList {
  constructor() {
    super();
    this.clearTabs();

    this.addTab("MODLOADER", {
      label: "Modloader",
      icon: "option-cat-GENERAL",
    });
    this.addTab("MODS", {
      label: "Mods",
      icon: "option-cat-GENERAL",
    });
  }

  onCreateListEntries(category, list, layout, entry) {
    console.log(category, list, layout, entry);
    const keys = g_options
      .getOptionKeys(category)
      .filter((k) => k.startsWith("modloader-"));
    let y = 0;

    for (let i = 0, len = keys.length; i < len; i++) {
      const key = keys[i];
      if (!key) continue;

      const row = new OptionRow(key, y);
      list.push(row, true);
      // layout.setRow(row, y);
      y++;
    }
  }
}

class OptionMenu extends GuiElement {
  constructor(onChange) {
    super();
    const g_system = terra.g_system;

    this.active = false;
    this.onChange = onChange;

    this.setSize(
      g_system.size.x,
      g_system.size.y - MENU_DEFAULTS.BAR_HEIGHT * 2
      // g_system.size.y
    );

    this.tabs = new OptionTabs();
    this.tabs.setStates({
      DEFAULT: { spline: "EASE", duration: 0.2, transform: { alpha: 1.0 } },
      HIDDEN: {
        spline: "EASE",
        duration: 0.2,
        transform: {
          alpha: 0.0,
          offsetX: -OPTION_BINDING_ROW_DEFAULTS.WIDTH / 2,
        },
      },
    });
    this.tabs.setAlign(GUI_ALIGN_X.RIGHT, GUI_ALIGN_Y.TOP);
    this.tabs.setPos(
      MENU_DEFAULTS.EDGE_HORIZONTAL - 1,
      MENU_DEFAULTS.EDGE_VERTICAL
    );
    this.tabs.getPanel().padding.set(14, 2, 14, 2);
    this.tabs.setContentSize(OPTION_ROW_DEFAULTS.WIDTH, this.tabs.hook.size.y);
    this.tabs.setSize(this.tabs.hook.size.x, MENU_DEFAULTS.SUB_SAFE_HEIGHT);
    this.tabs.doStateTransition("HIDDEN", true);
    this.tabs.addObserver(this);
    this.addChild(this.tabs);
  }

  enter() {
    if (this.active) return;
    this.active = true;
    // this.tabs.validateInput();
    this.tabs.goTop();
    this.tabs.setTab("MODLOADER", true);
    this.tabs.enter();
  }
  leave() {
    if (!this.active) return;
    this.active = false;
    this.tabs.leave();
  }
}

class CustomSubMenu extends Injectable(OptionsMenu) {
  constructor() {
    super();
    this.loaderOpts = new OptionMenu(() => (g_menu.optionsChanged = true));
    this.addChild(this.loaderOpts);
    this.registerShortcut(SHORTCUT_BUTTON.FIRST, {
      label: "Modloader Options",
    });
  }

  onShortcutPressed(button) {
    super.onShortcutPressed(button);

    if (button === SHORTCUT_BUTTON.FIRST) {
      this.enterModloaderOptions();
    }
  }

  enterModloaderOptions() {
    this.enterSubMask();
    g_menuSFX.confirmMedium();
    g_menu.pushBackCallback(() => {
      g_menu.popBackCallback();
      this.loaderOpts.leave();
      this.leaveSubMask();
    });
    this.loaderOpts.enter();
  }
}

// class CustomOptionsMenu_1 extends Injectable(OptionsTabList) {
//   onCreateListEntries(
//     category: string,
//     list: any /*ScrollableList*/,
//     layout: any /*OptionFocusGrid*/,
//     entry: any /*TabListEntry*/
//   ) {
//     if (category !== "ALYXIA")
//       return super.onCreateListEntries(category, list, layout, entry);

//     // const color = Color.fromString("#ff0000");
//     // const square = new ColorGui(color);
//     // square.setSize(50, 50);
//     // square.focusLost = () => {};

//     for (const type of Object.keys(BUTTON_TYPES)) {
//       list.push(
//         new TextButton(type, {
//           type: BUTTON_TYPES[type],
//           width: 120,
//           minWidth: 70,
//           cutDirHorz: NP_CUT_DIR.START,
//         })
//       );
//     }
//   }
// }

const CustomOptionsMenu = [UIDebugger, CustomSubMenu /*CustomOptionsMenu_1*/];
export default CustomOptionsMenu;
