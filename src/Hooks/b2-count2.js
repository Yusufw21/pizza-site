import { useEffect } from "react";

export function b2__count2({ b2_count2, set_b2_count2 }) {
  useEffect(() => {
    if (b2_count2 <= 0) set_b2_count2(0);
    if (b2_count2 >= 10) set_b2_count2(10);
  }, [b2_count2]);
}
