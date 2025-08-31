import { useEffect } from "react";

export function hide_burger_menu_hook(resizeEraser) {
  useEffect(() => {
    addEventListener("resize", resizeEraser);

    return () => removeEventListener("resize", resizeEraser);
  });
}

// REMOVES MENU WHEN WIDTH UP TO 1060PX
