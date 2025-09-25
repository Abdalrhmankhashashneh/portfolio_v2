import { useEffect } from "react";
import ScrollMagic from "scrollmagic";

export function useScrollMagic(selector: string = "[data-scrollmagic]") {
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const controller = new ScrollMagic.Controller();
    const scenes: ScrollMagic.Scene[] = [];

    document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
      const scene = new ScrollMagic.Scene({
        triggerElement: element,
        triggerHook: 0.9,
        reverse: false,
      })
        .on("enter", () => {
          element.classList.add("scrollmagic-in");
        })
        .addTo(controller);

      scenes.push(scene);
    });

    controller.update(true);

    return () => {
      scenes.forEach((scene) => scene.destroy(true));
      controller.destroy(true);
    };
  }, [selector]);
}
