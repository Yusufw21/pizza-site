import { useEffect } from "react";

export function b2__count4({ b2_count4, set_b2_count4 }) {
  useEffect(() => {
    if (b2_count4 <= 0) set_b2_count4(0);
    if (b2_count4 >= 10) set_b2_count4(10);
  }, [b2_count4]);
}
