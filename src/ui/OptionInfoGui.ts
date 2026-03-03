import { OptionTypeGui } from "@project-selene/api/terra";

export class OptionInfoGui extends OptionTypeGui {
  constructor(row, option) {
    super(row, option);
  }
}
OptionInfoGui.type = "INFO";
