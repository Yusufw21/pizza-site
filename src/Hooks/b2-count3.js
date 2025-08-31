import { useEffect } from "react";

export function b2__count3({ b2_count3, set_b2_count3 }) {
  useEffect(() => {
    if (b2_count3 <= 0) set_b2_count3(0);
    if (b2_count3 >= 10) set_b2_count3(10);
  }, [b2_count3]);
}
