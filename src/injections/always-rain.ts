import { Injectable, terra } from "@project-selene/api";
import { Climate, Game, WEATHER } from "@project-selene/api/terra";

export default class AlwaysRain extends Injectable(Game) {
  update() {
    // terra.g_terraEvent.start(
    //   new HUD_STEPS[0]({
    //     msgType: TOP_MSG_TYPE.LANDMARK,
    //     // title: new WypeLang(),
    //     // text: new WypeLang(),
    //     title: '',
    //     text: '',
    //   }),
    //   TERRA_EVENT_TYPE.INTERRUPTABLE,
    // );
    // new CLIMATE_STEPS[0]({
    //   weather: WEATHER.RAIN_STRONG,
    //   duration: 1,
    // }).start();

    // WORKS
    // new HUD_STEPS[0]({
    //   msgType: TOP_MSG_TYPE.LANDMARK,
    //   title: new WypeLang(),
    //   text: new WypeLang(),
    // }).start();

    if (terra.g_climate && false) {
      // @ts-expect-error not typed
      const flashback = Climate.fetch("ptcTest2");

      terra.g_climate.setClimate(flashback);
      terra.g_climate.setOverrideClimate(flashback);

      terra.g_climate.forceWeather(WEATHER.RAIN_STRONG, 0);
      terra.g_climate.updateWeather(0);
    }

    return super.update();
  }
}
