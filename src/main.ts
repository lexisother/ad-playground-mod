import { type Mod } from "@project-selene/api";
import {
  FEAT_MENU,
  OPTION_CATEGORIES,
  OptionGuiTypeBuilder,
  TITLE_BUTTONS,
} from "@project-selene/api/terra";
import AlwaysRain from "./injections/always-rain";
import { OptionInfoGui } from "./ui/OptionInfoGui";
import CustomOptionsMenu from "./injections/custom-options";

const injections = [AlwaysRain, ...CustomOptionsMenu];

const orig_onIntegrate = FEAT_MENU.onIntegrate;
FEAT_MENU.onIntegrate = () => {
  orig_onIntegrate();
  OptionGuiTypeBuilder.register(OptionInfoGui);
};

export default function main(mod: Mod) {
  console.log("dev mod init");

  OPTION_CATEGORIES[99] = "ALYXIA";
  OPTION_CATEGORIES.ALYXIA = 99;

  TITLE_BUTTONS[5] = "MODS";
  TITLE_BUTTONS.MODS = 5;
  TITLE_BUTTONS[6] = "EXIT";
  TITLE_BUTTONS.EXIT = 6;

  injections.map((i) => mod.inject(i));
}
